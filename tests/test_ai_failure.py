import pytest

from app.ai.failing_provider import FailingAIProvider
from app.database.connection import SessionLocal
from app.exceptions import AIServiceError
from app.models import Issue
from app.repositories.analysis_repository import AIAnalysisRepository
from app.repositories.issue_repository import IssueRepository
from app.services.ai_service import AIService


def test_ai_service_handles_provider_failure():

    db = SessionLocal()

    try:
        issue = Issue(
            title="Test AI failure",
            description="This issue is used to test AI failure handling.",
        )

        issue_repository = IssueRepository()
        issue_repository.create(db, issue)

        service = AIService(
            provider=FailingAIProvider(),
            issue_repository=issue_repository,
            analysis_repository=AIAnalysisRepository(),
        )

        with pytest.raises(AIServiceError):
            service.analyze_issue(
                db,
                issue.id,
            )

    finally:
        db.close()