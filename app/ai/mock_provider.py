from app.ai.base import AIProvider


class MockAIProvider(AIProvider):
    """Mock AI provider used for development and testing."""

    def analyze_issue(
        self,
        title: str,
        description: str,
    ) -> dict:
        return {
            "category": "APPLICATION",
            "severity": "MEDIUM",
            "priority": "P2",
            "assigned_team": "BACKEND",
            "possible_cause": "Unexpected application behavior",
            "recommendation": "Review application logs and reproduce the issue locally.",
            "confidence": 0.75,
        }