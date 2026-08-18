from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_get_existing_issue():

    response = client.get("/issues/1")

    assert response.status_code == 200

    data = response.json()

    assert data["id"] == 1
    assert "title" in data
    assert "description" in data


def test_get_missing_issue():

    response = client.get("/issues/99999")

    assert response.status_code == 404

    data = response.json()

    assert data["detail"] == "Issue 99999 not found"