from app.ai.base import AIProvider
from app.exceptions import AIServiceError


class FailingAIProvider(AIProvider):
    """Test provider that simulates an AI service failure."""

    def analyze_issue(
        self,
        title: str,
        description: str,
    ) -> dict:

        raise AIServiceError(
            "Simulated AI provider failure"
        )