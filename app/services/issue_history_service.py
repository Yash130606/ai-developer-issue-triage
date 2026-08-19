from sqlalchemy.orm import Session

from app.models.issue_history import IssueHistory
from app.repositories.issue_history_repository import IssueHistoryRepository


class IssueHistoryService:
    """Creates and retrieves issue audit events."""

    def __init__(self, repository: IssueHistoryRepository):
        self.repository = repository

    def record_event(
        self,
        db: Session,
        issue_id: int,
        event_type: str,
        description: str,
        old_value: str | None = None,
        new_value: str | None = None,
    ) -> IssueHistory:
        event = IssueHistory(
            issue_id=issue_id,
            event_type=event_type,
            description=description,
            old_value=old_value,
            new_value=new_value,
        )

        return self.repository.create(db, event)

    def get_issue_history(
        self,
        db: Session,
        issue_id: int,
    ) -> list[IssueHistory]:
        return self.repository.get_by_issue_id(db, issue_id)