const API_BASE_URL = "http://127.0.0.1:8000";

function getAuthHeaders() {
  const token = localStorage.getItem("access_token");

  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {};
}


// =========================================================
// GET ALL ISSUES
// =========================================================

export async function getIssues() {
  const response = await fetch(
    `${API_BASE_URL}/issues`,
    {
      headers: {
        ...getAuthHeaders(),
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch issues");
  }

  return response.json();
}


// =========================================================
// GET SINGLE ISSUE
// =========================================================

export async function getIssue(issueId) {
  const response = await fetch(
    `${API_BASE_URL}/issues/${issueId}`,
    {
      headers: {
        ...getAuthHeaders(),
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch issue");
  }

  return response.json();
}


// =========================================================
// CREATE ISSUE
// =========================================================

export async function createIssue(issueData) {
  const response = await fetch(
    `${API_BASE_URL}/issues`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },

      body: JSON.stringify(issueData),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to create issue");
  }

  return response.json();
}


// =========================================================
// AI ANALYSIS
// =========================================================

export async function analyzeIssue(issueId) {
  const response = await fetch(
    `${API_BASE_URL}/issues/${issueId}/analyze`,
    {
      method: "POST",

      headers: {
        Accept: "application/json",
        ...getAuthHeaders(),
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to analyze issue");
  }

  return response.json();
}


// =========================================================
// UPDATE ISSUE
// =========================================================

export async function updateIssue(
  issueId,
  updates
) {
  const response = await fetch(
    `${API_BASE_URL}/issues/${issueId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...getAuthHeaders(),
      },

      body: JSON.stringify(updates),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to update issue");
  }

  return response.json();
}


// =========================================================
// ISSUE HISTORY
// =========================================================

export async function getIssueHistory(issueId) {
  const response = await fetch(
    `${API_BASE_URL}/issues/${issueId}/history`,
    {
      headers: {
        ...getAuthHeaders(),
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch issue history"
    );
  }

  return response.json();
}