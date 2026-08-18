from sqlalchemy.orm import Session

from app.models.analysis import AIAnalysis


class AIAnalysisRepository:
    """Handles database operations related to AI analysis."""

    def create(
        self,
        db: Session,
        analysis: AIAnalysis,
    ) -> AIAnalysis:
        db.add(analysis)
        db.commit()
        db.refresh(analysis)
        return analysis

    def get_by_issue_id(
        self,
        db: Session,
        issue_id: int,
    ) -> AIAnalysis | None:
        return (
            db.query(AIAnalysis)
            .filter(AIAnalysis.issue_id == issue_id)
            .order_by(AIAnalysis.id.desc())
            .first()
        )