from sqlalchemy.orm import Session

from app.models.issue import Issue
from app.repositories.issue_repository import IssueRepository


class IssueService:
    """Contains business logic related to issues."""

    def __init__(self, repository: IssueRepository):
        self.repository = repository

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

        return self.repository.create(db, issue)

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

        return self.repository.update(db, issue, updates)

    def delete_issue(
        self,
        db: Session,
        issue_id: int,
    ) -> bool:
        issue = self.repository.get_by_id(db, issue_id)

        if issue is None:
            return False

        self.repository.delete(db, issue)
        return True