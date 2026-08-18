from app.ai.base import AIProvider


class AIService:
    """Handles AI-powered issue analysis."""

    def __init__(self, provider: AIProvider):
        self.provider = provider

    def analyze_issue(
        self,
        title: str,
        description: str,
    ) -> dict:
        return self.provider.analyze_issue(
            title=title,
            description=description,
        )