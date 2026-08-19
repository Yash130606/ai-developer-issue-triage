from pydantic import ValidationError

from app.ai.base import AIProvider
from app.exceptions import AIServiceError
from app.models.analysis import AIAnalysis
from app.repositories.analysis_repository import AIAnalysisRepository
from app.repositories.issue_history_repository import IssueHistoryRepository
from app.repositories.issue_repository import IssueRepository
from app.schemas.ai_analysis import AIAnalysisResponse
from app.services.issue_history_service import IssueHistoryService
from app.services.triage_rules import (
    determine_final_priority,
    normalize_team,
)


class AIService:
    """Handles AI-powered issue analysis."""

    def __init__(
        self,
        provider: AIProvider,
        issue_repository: IssueRepository,
        analysis_repository: AIAnalysisRepository,
        history_repository: IssueHistoryRepository | None = None,
    ):
        self.provider = provider
        self.issue_repository = issue_repository
        self.analysis_repository = analysis_repository

        self.history_service = IssueHistoryService(
            history_repository or IssueHistoryRepository()
        )

    def analyze_issue(
        self,
        db,
        issue_id: int,
    ) -> AIAnalysisResponse:

        # 1. Get issue
        issue = self.issue_repository.get_by_id(
            db,
            issue_id,
        )

        if issue is None:
            raise ValueError(
                f"Issue {issue_id} not found"
            )

        # 2. Ask AI provider to analyze issue
        try:
            result = self.provider.analyze_issue(
                title=issue.title,
                description=issue.description,
            )
        except AIServiceError:
            # Preserve known AI service errors
            raise
        except Exception as exc:
            raise AIServiceError(
                "AI provider failed while analyzing the issue"
            ) from exc

        # 3. Validate AI output
        try:
            validated = AIAnalysisResponse(**result)
        except ValidationError as exc:
            raise AIServiceError(
                "AI provider returned an invalid analysis format"
            ) from exc

        # 4. Normalize AI-generated values
        normalized_team = normalize_team(
            validated.assigned_team
        )

        final_priority = determine_final_priority(
            validated.priority,
            validated.severity,
        )

        # 5. Update issue with AI triage result
        self.issue_repository.update(
            db,
            issue,
            {
                "category": validated.category,
                "severity": validated.severity,
                "priority": final_priority,
                "assigned_team": normalized_team,
                "status": "IN_PROGRESS",
            },
        )

        # 6. Save AI reasoning
        analysis = AIAnalysis(
            issue_id=issue.id,
            possible_cause=validated.possible_cause,
            recommendation=validated.recommendation,
            confidence=validated.confidence,
        )

        self.analysis_repository.create(
            db,
            analysis,
        )

        # 7. Record AI analysis in audit history
        self.history_service.record_event(
            db=db,
            issue_id=issue.id,
            event_type="AI_ANALYZED",
            description="AI triage analysis completed",
        )

        # 8. Return normalized result
        return AIAnalysisResponse(
            category=validated.category,
            severity=validated.severity,
            priority=final_priority,
            assigned_team=normalized_team,
            possible_cause=validated.possible_cause,
            recommendation=validated.recommendation,
            confidence=validated.confidence,
        )