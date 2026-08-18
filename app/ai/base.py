from abc import ABC, abstractmethod


class AIProvider(ABC):
    """Abstract interface for AI providers."""

    @abstractmethod
    def analyze_issue(
        self,
        title: str,
        description: str,
    ) -> dict:
        """Analyze a software issue and return structured results."""
        raise NotImplementedError