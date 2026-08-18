from pydantic import BaseModel, Field


class AIAnalysisResponse(BaseModel):
    category: str
    severity: str
    priority: str
    assigned_team: str
    possible_cause: str
    recommendation: str
    confidence: float = Field(ge=0.0, le=1.0)