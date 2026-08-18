from datetime import datetime

from pydantic import BaseModel, ConfigDict


class IssueCreate(BaseModel):
    title: str
    description: str


class IssueUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    category: str | None = None
    severity: str | None = None
    priority: str | None = None
    assigned_team: str | None = None
    status: str | None = None


class IssueResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str | None
    severity: str | None
    priority: str | None
    assigned_team: str | None
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)