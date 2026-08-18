from dataclasses import dataclass


@dataclass
class TriageResult:
    category: str
    severity: str
    priority: str
    assigned_team: str
    possible_cause: str
    recommendation: str
    confidence: float


def normalize_team(team: str) -> str:
    """Normalize AI-generated team names."""

    team_lower = team.lower()

    if "backend" in team_lower:
        return "BACKEND"

    if "frontend" in team_lower:
        return "FRONTEND"

    if "database" in team_lower or "db" in team_lower:
        return "DATABASE"

    if "devops" in team_lower or "infrastructure" in team_lower:
        return "DEVOPS"

    if "security" in team_lower:
        return "SECURITY"

    if "mobile" in team_lower:
        return "MOBILE"

    return team.upper()


def normalize_priority(priority: str) -> str:
    """Normalize AI-generated priority."""

    priority = priority.strip().upper()

    allowed = {"P1", "P2", "P3", "P4"}

    if priority in allowed:
        return priority

    return "P3"

def determine_final_priority(
    ai_priority: str,
    severity: str,
) -> str:
    """Determine final priority using AI result and deterministic rules."""

    priority = normalize_priority(ai_priority)
    severity = severity.strip().lower()

    if severity == "critical":
        return "P1"

    if severity == "high" and priority in {"P1", "P2"}:
        return priority

    if severity == "medium" and priority == "P1":
        return "P2"

    return priority