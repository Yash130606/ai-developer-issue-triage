const API_BASE_URL = "http://127.0.0.1:8000";

export async function loginUser(email, password) {
  const response = await fetch(
    `${API_BASE_URL}/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Login failed"
    );
  }

  // Store authentication information
  localStorage.setItem(
    "access_token",
    data.access_token
  );

  localStorage.setItem(
    "user",
    JSON.stringify({
      user_id: data.user_id,
      name: data.name,
      role: data.role,
    })
  );

  return data;
}