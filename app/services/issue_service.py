from sqlalchemy.orm import Session

from app.models.issue import Issue
from app.repositories.issue_repository import IssueRepository
from app.repositories.issue_history_repository import IssueHistoryRepository
from app.services.issue_history_service import IssueHistoryService


class IssueService:
    """Contains business logic related to issues."""

    def __init__(
        self,
        repository: IssueRepository,
        history_repository: IssueHistoryRepository | None = None,
    ):
        self.repository = repository

        self.history_service = IssueHistoryService(
            history_repository or IssueHistoryRepository()
        )

    def create_issue(
        self,
        db: Session,
        title: str,
        description: str,
    ) -> Issue:
        issue = Issue(
            title=title,
            description=description,
        )

        created_issue = self.repository.create(db, issue)

        # Record issue creation in audit history
        self.history_service.record_event(
            db=db,
            issue_id=created_issue.id,
            event_type="ISSUE_CREATED",
            description="Issue created",
        )

        return created_issue

    def get_issue(
        self,
        db: Session,
        issue_id: int,
    ) -> Issue | None:
        return self.repository.get_by_id(db, issue_id)

    def get_all_issues(
        self,
        db: Session,
    ) -> list[Issue]:
        return self.repository.get_all(db)

    def update_issue(
        self,
        db: Session,
        issue_id: int,
        updates: dict,
    ) -> Issue | None:
        issue = self.repository.get_by_id(db, issue_id)

        if issue is None:
            return None

        # Capture old values before updating
        old_values = {}

        for field, new_value in updates.items():
            if not hasattr(issue, field):
                continue

            old_value = getattr(issue, field)

            if old_value != new_value:
                old_values[field] = old_value

        # Update issue
        updated_issue = self.repository.update(
            db,
            issue,
            updates,
        )

        # Record changes in audit history
        for field, old_value in old_values.items():
            new_value = getattr(updated_issue, field)

            self.history_service.record_event(
                db=db,
                issue_id=updated_issue.id,
                event_type=f"{field.upper()}_CHANGED",
                description=f"{field} changed",
                old_value=(
                    str(old_value)
                    if old_value is not None
                    else None
                ),
                new_value=(
                    str(new_value)
                    if new_value is not None
                    else None
                ),
            )

        return updated_issue

    def delete_issue(
        self,
        db: Session,
        issue_id: int,
    ) -> bool:
        issue = self.repository.get_by_id(db, issue_id)

        if issue is None:
            return False

        # Record deletion before removing the issue
        self.history_service.record_event(
            db=db,
            issue_id=issue.id,
            event_type="ISSUE_DELETED",
            description="Issue deleted",
        )

        self.repository.delete(db, issue)

        return True