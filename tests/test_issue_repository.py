from app.database.connection import SessionLocal
from app.models.issue import Issue
from app.repositories.issue_repository import IssueRepository


def test_get_issue_by_id():
    db = SessionLocal()
    repository = IssueRepository()

    issue = repository.get_by_id(db, 1)

    assert issue is not None
    assert issue.id == 1
    assert issue.title == "Application crashes during PDF upload"

    db.close()