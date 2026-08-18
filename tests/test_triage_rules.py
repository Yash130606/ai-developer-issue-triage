from app.services.triage_rules import (
    determine_final_priority,
    normalize_priority,
    normalize_team,
)


def test_normalize_backend_team():
    assert normalize_team("Backend Engineering") == "BACKEND"


def test_normalize_frontend_team():
    assert normalize_team("Frontend Development") == "FRONTEND"


def test_normalize_devops_team():
    assert normalize_team("DevOps Infrastructure") == "DEVOPS"


def test_normalize_priority():
    assert normalize_priority("p1") == "P1"


def test_invalid_priority_defaults_to_p3():
    assert normalize_priority("urgent") == "P3"


def test_critical_issue_becomes_p1():
    assert determine_final_priority("P3", "Critical") == "P1"


def test_high_p1_remains_p1():
    assert determine_final_priority("P1", "High") == "P1"


def test_medium_p1_becomes_p2():
    assert determine_final_priority("P1", "Medium") == "P2"


def test_low_p3_remains_p3():
    assert determine_final_priority("P3", "Low") == "P3"