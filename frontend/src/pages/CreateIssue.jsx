import { useState } from "react";
import { createIssue, analyzeIssue, getIssue } from "../services/api";

function CreateIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [issue, setIssue] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const [creating, setCreating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [error, setError] = useState("");

  const handleCreateIssue = async (event) => {
    event.preventDefault();

    setCreating(true);
    setError("");
    setAnalysis(null);

    try {
      const data = await createIssue({
        title,
        description,
      });

      setIssue(data);

      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
      setError("Failed to create issue.");
    } finally {
      setCreating(false);
    }
  };

  const handleAnalyzeIssue = async () => {
    if (!issue) return;

    setAnalyzing(true);
    setError("");

    try {
      const data = await analyzeIssue(issue.id);

      setAnalysis(data.analysis);

      const updatedIssue = await getIssue(issue.id);

      setIssue(updatedIssue);
    } catch (error) {
      console.error(error);
      setError("Failed to analyze issue.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="page">

      <section className="card">

        <span className="analysis-label">
          DEVELOPER PORTAL
        </span>

        <h2>Create Developer Issue</h2>

        <p className="subtitle">
          Submit an issue for AI-powered triage.
        </p>

        <form onSubmit={handleCreateIssue}>

          <label htmlFor="title">
            Title
          </label>

          <input
            id="title"
            type="text"
            placeholder="e.g. Application crashes during PDF upload"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

          <label htmlFor="description">
            Description
          </label>

          <textarea
            id="description"
            rows="7"
            placeholder="Describe the issue..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />

          <button
            type="submit"
            disabled={creating}
          >
            {creating ? "Creating..." : "Create Issue"}
          </button>

        </form>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

      </section>


      {issue && (
        <section className="card issue-card">

          <div className="section-header">

            <div>
              <span className="analysis-label">
                ISSUE #{issue.id}
              </span>

              <h2>{issue.title}</h2>

              <p className="issue-title">
                {issue.description}
              </p>
            </div>

            <span className="status">
              {issue.status}
            </span>

          </div>

          <button
            onClick={handleAnalyzeIssue}
            disabled={analyzing}
          >
            {analyzing
              ? "🤖 Analyzing..."
              : "🤖 Analyze with AI"}
          </button>

        </section>
      )}


      {analysis && (
        <section className="card analysis-card">

          <div className="analysis-header">

            <div>

              <span className="analysis-label">
                AI POWERED ANALYSIS
              </span>

              <h2>🤖 AI Triage Result</h2>

              <p className="analysis-subtitle">
                Automated issue classification and recommendation
              </p>

            </div>

            <div className="confidence-box">

              <span>Confidence</span>

              <strong>
                {(analysis.confidence * 100).toFixed(0)}%
              </strong>

            </div>

          </div>


          <div className="result-grid">

            <div className="result-item">
              <span>Category</span>
              <strong>{analysis.category}</strong>
            </div>

            <div className="result-item">
              <span>Severity</span>
              <strong>{analysis.severity}</strong>
            </div>

            <div className="result-item">
              <span>Priority</span>
              <strong className="priority">
                {analysis.priority}
              </strong>
            </div>

            <div className="result-item">
              <span>Assigned Team</span>
              <strong>{analysis.assigned_team}</strong>
            </div>

          </div>


          <div className="analysis-section">

            <div className="analysis-section-title">
              🔍
              <h3>Possible Cause</h3>
            </div>

            <p>
              {analysis.possible_cause}
            </p>

          </div>


          <div className="analysis-section">

            <div className="analysis-section-title">
              💡
              <h3>Recommendation</h3>
            </div>

            <p>
              {analysis.recommendation}
            </p>

          </div>


          <div className="analysis-footer">

            <span>Issue Status</span>

            <span className="status status-active">
              {issue.status}
            </span>

          </div>

        </section>
      )}

    </div>
  );
}

export default CreateIssue;