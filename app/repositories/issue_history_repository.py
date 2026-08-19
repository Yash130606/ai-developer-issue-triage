from sqlalchemy.orm import Session

from app.models.issue_history import IssueHistory


class IssueHistoryRepository:
    """Handles database operations for issue audit history."""

    def create(
        self,
        db: Session,
        history: IssueHistory,
    ) -> IssueHistory:
        db.add(history)
        db.commit()
        db.refresh(history)
        return history

    def get_by_issue_id(
        self,
        db: Session,
        issue_id: int,
    ) -> list[IssueHistory]:
        return (
            db.query(IssueHistory)
            .filter(IssueHistory.issue_id == issue_id)
            .order_by(IssueHistory.created_at.asc())
            .all()
        )