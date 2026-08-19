from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.ai.openrouter_provider import OpenRouterProvider
from app.database.dependencies import get_db
from app.exceptions import AIServiceError
from app.repositories.analysis_repository import AIAnalysisRepository
from app.repositories.issue_history_repository import IssueHistoryRepository
from app.repositories.issue_repository import IssueRepository
from app.schemas.issue import IssueCreate, IssueResponse, IssueUpdate
from app.services.ai_service import AIService
from app.services.issue_history_service import IssueHistoryService
from app.services.issue_service import IssueService
from app.api.dependencies import require_authority


router = APIRouter(
    prefix="/issues",
    tags=["Issues"],
)


def get_issue_service() -> IssueService:
    return IssueService(
        repository=IssueRepository(),
        history_repository=IssueHistoryRepository(),
    )


def get_ai_service() -> AIService:
    return AIService(
        provider=OpenRouterProvider(),
        issue_repository=IssueRepository(),
        analysis_repository=AIAnalysisRepository(),
        history_repository=IssueHistoryRepository(),
    )


@router.post(
    "",
    response_model=IssueResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_issue(
    issue_data: IssueCreate,
    db: Session = Depends(get_db),
):
    service = get_issue_service()

    return service.create_issue(
        db=db,
        title=issue_data.title,
        description=issue_data.description,
    )


@router.get(
    "",
    response_model=list[IssueResponse],
)
def get_all_issues(
    db: Session = Depends(get_db),
):
    service = get_issue_service()

    return service.get_all_issues(db)


@router.get(
    "/{issue_id}",
    response_model=IssueResponse,
)
def get_issue(
    issue_id: int,
    db: Session = Depends(get_db),
):
    service = get_issue_service()

    issue = service.get_issue(
        db=db,
        issue_id=issue_id,
    )

    if issue is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Issue {issue_id} not found",
        )

    return issue


@router.put(
    "/{issue_id}",
    response_model=IssueResponse,
)
def update_issue(
    issue_id: int,
    issue_data: IssueUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(require_authority),
):
    service = get_issue_service()

    updates = issue_data.model_dump(
        exclude_unset=True,
    )

    issue = service.update_issue(
        db=db,
        issue_id=issue_id,
        updates=updates,
    )

    if issue is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Issue {issue_id} not found",
        )

    return issue


@router.delete(
    "/{issue_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_issue(
    issue_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_authority),
):
    service = get_issue_service()

    deleted = service.delete_issue(
        db=db,
        issue_id=issue_id,
    )

    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Issue {issue_id} not found",
        )

    return None


@router.post(
    "/{issue_id}/analyze",
)
def analyze_issue(
    issue_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_authority),
):
    service = get_ai_service()

    try:
        result = service.analyze_issue(
            db=db,
            issue_id=issue_id,
        )

        return {
            "issue_id": issue_id,
            "analysis": result.model_dump(),
        }

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )

    except AIServiceError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        )


@router.get(
    "/{issue_id}/history",
)
def get_issue_history(
    issue_id: int,
    db: Session = Depends(get_db),
):
    service = get_issue_service()

    issue = service.get_issue(
        db=db,
        issue_id=issue_id,
    )

    if issue is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Issue {issue_id} not found",
        )

    history_service = IssueHistoryService(
        IssueHistoryRepository()
    )

    return history_service.get_issue_history(
        db=db,
        issue_id=issue_id,
    )