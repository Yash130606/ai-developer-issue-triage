from sqlalchemy.orm import Session

from app.models.issue import Issue


class IssueRepository:
    """Handles database operations related to issues."""

    def create(self, db: Session, issue: Issue) -> Issue:
        db.add(issue)
        db.commit()
        db.refresh(issue)
        return issue

    def get_by_id(self, db: Session, issue_id: int) -> Issue | None:
        return db.query(Issue).filter(Issue.id == issue_id).first()

    def get_all(self, db: Session) -> list[Issue]:
        return db.query(Issue).all()

    def delete(self, db: Session, issue: Issue) -> None:
        db.delete(issue)
        db.commit()

    def update(self, db: Session, issue: Issue, updates: dict) -> Issue:
        for field, value in updates.items():
            if hasattr(issue, field):
                setattr(issue, field, value)
                
        db.commit()
        db.refresh(issue)
        return issue