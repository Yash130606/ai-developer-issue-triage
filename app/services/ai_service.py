from app.ai.base import AIProvider
from app.models.analysis import AIAnalysis
from app.repositories.analysis_repository import AIAnalysisRepository
from app.repositories.issue_repository import IssueRepository
from app.schemas.ai_analysis import AIAnalysisResponse


class AIService:
    """Handles AI-powered issue analysis."""

    def __init__(
        self,
        provider: AIProvider,
        issue_repository: IssueRepository,
        analysis_repository: AIAnalysisRepository,
    ):
        self.provider = provider
        self.issue_repository = issue_repository
        self.analysis_repository = analysis_repository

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
        result = self.provider.analyze_issue(
            title=issue.title,
            description=issue.description,
        )

        # 3. Validate AI output
        validated = AIAnalysisResponse(**result)

        # 4. Update issue with AI triage information
        self.issue_repository.update(
            db,
            issue,
            {
                "category": validated.category,
                "severity": validated.severity,
                "priority": validated.priority,
                "assigned_team": validated.assigned_team,
            },
        )

        # 5. Save AI reasoning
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

        return validated