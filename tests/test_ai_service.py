from app.ai.mock_provider import MockAIProvider
from app.database.connection import SessionLocal
from app.models import Issue
from app.repositories.analysis_repository import AIAnalysisRepository
from app.repositories.issue_repository import IssueRepository
from app.services.ai_service import AIService


def test_ai_service_analyzes_issue():

    db = SessionLocal()

    try:
        issue = Issue(
            title="Test application crash",
            description="Application crashes during file upload.",
        )

        issue_repository = IssueRepository()
        issue_repository.create(db, issue)

        service = AIService(
            provider=MockAIProvider(),
            issue_repository=issue_repository,
            analysis_repository=AIAnalysisRepository(),
        )

        result = service.analyze_issue(
            db,
            issue.id,
        )

        db.refresh(issue)

        assert result.category == "APPLICATION"
        assert result.severity == "MEDIUM"
        assert result.priority == "P2"
        assert result.assigned_team == "BACKEND"

        assert issue.category == "APPLICATION"
        assert issue.severity == "MEDIUM"
        assert issue.priority == "P2"
        assert issue.assigned_team == "BACKEND"

        assert issue.status == "IN_PROGRESS"

    finally:
        db.close()