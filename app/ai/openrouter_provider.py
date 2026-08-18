import json
import os

from dotenv import load_dotenv
from openai import OpenAI

from app.ai.base import AIProvider
from app.exceptions import AIServiceError

load_dotenv()


class OpenRouterProvider(AIProvider):
    """AI provider implementation using OpenRouter."""

    def __init__(self):
        api_key = os.getenv("OPENROUTER_API_KEY")

        if not api_key:
            raise ValueError(
                "OPENROUTER_API_KEY is not configured"
            )

        self.model = os.getenv(
            "OPENROUTER_MODEL",
            "openrouter/free",
        )

        self.client = OpenAI(
            api_key=api_key,
            base_url="https://openrouter.ai/api/v1",
        )

    def analyze_issue(
        self,
        title: str,
        description: str,
    ) -> dict:

        prompt = f"""
You are an AI software engineering issue triage assistant.

Analyze the following developer issue.

TITLE:
{title}

DESCRIPTION:
{description}

Return ONLY valid JSON.

The JSON MUST contain exactly these fields:

{{
    "category": "string",
    "severity": "string",
    "priority": "P1/P2/P3/P4",
    "assigned_team": "string",
    "possible_cause": "string",
    "recommendation": "string",
    "confidence": 0.0
}}

Rules:

1. category should describe the issue type.
2. severity should describe the impact.
3. priority must be one of P1, P2, P3, P4.
4. assigned_team should be the most appropriate engineering team.
5. possible_cause should explain the likely root cause.
6. recommendation should provide practical next steps.
7. confidence must be between 0.0 and 1.0.
8. Do not include markdown.
9. Do not include explanations outside the JSON.
"""
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {
                        "role": "user",
                        "content": prompt,
                    }
            ],
        )
        except Exception as exc:
            raise AIServiceError(
                f"AI provider request failed: {exc}"
            ) from exc

        content = response.choices[0].message.content

        if not content:
            raise ValueError(
                "LLM returned an empty response"
            )

        try:
            return json.loads(content)
        except json.JSONDecodeError as exc:
            raise AIServiceError(
                "AI provider returned invalid JSON"
            ) from exc