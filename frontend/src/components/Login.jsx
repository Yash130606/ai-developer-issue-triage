import { useState } from "react";
import { loginUser } from "../services/auth";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const result = await loginUser(
        email,
        password
      );

      localStorage.setItem(
        "access_token",
        result.access_token
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          user_id: result.user_id,
          name: result.name,
          role: result.role,
        })
      );

      onLogin(result);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">

      <div className="card" style={{ maxWidth: "500px", margin: "60px auto" }}>

        <span className="analysis-label">
          SECURE ACCESS
        </span>

        <h2>Sign in to IssueFlow</h2>

        <p className="subtitle">
          Access the developer and authority workspace.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            value={email}
            placeholder="you@company.com"
            onChange={(event) =>
              setEmail(event.target.value)
            }
            required
          />

          <label>Password</label>

          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(event) =>
              setPassword(event.target.value)
            }
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>

        </form>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

      </div>

    </div>
  );
}

export default Login;