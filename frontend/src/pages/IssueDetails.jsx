import { useEffect, useState } from "react";
import {
  getIssue,
  getIssueHistory,
  updateIssue,
  analyzeIssue,
} from "../services/api";

function IssueDetails({ issueId, onBack }) {
  const [issue, setIssue] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [team, setTeam] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // --------------------------------------------------
  // Load issue + audit history
  // --------------------------------------------------

  const loadIssue = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getIssue(issueId);
      const historyData = await getIssueHistory(issueId);

      setIssue(data);

      setStatus(data.status || "OPEN");
      setPriority(data.priority || "P3");
      setTeam(data.assigned_team || "");

      setHistory(historyData || []);
    } catch (error) {
      console.error(error);
      setError("Failed to load issue.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssue();
  }, [issueId]);

  // --------------------------------------------------
  // Update issue
  // --------------------------------------------------

  const handleUpdate = async () => {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      const updatedIssue = await updateIssue(issueId, {
        status,
        priority,
        assigned_team: team,
      });

      setIssue(updatedIssue);

      // Reload history so newly created audit events appear
      const historyData = await getIssueHistory(issueId);
      setHistory(historyData || []);

      setMessage("Issue updated successfully.");
    } catch (error) {
      console.error(error);
      setError("Failed to update issue.");
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // AI analysis
  // --------------------------------------------------

  const handleAnalyze = async () => {
    try {
      setAnalyzing(true);
      setMessage("");
      setError("");

      const result = await analyzeIssue(issueId);

      setAnalysis(result.analysis);

      // Refresh issue because AI updates the issue
      const updatedIssue = await getIssue(issueId);

      setIssue(updatedIssue);
      setStatus(updatedIssue.status || "OPEN");
      setPriority(updatedIssue.priority || "P3");
      setTeam(updatedIssue.assigned_team || "");

      // Refresh audit history
      const historyData = await getIssueHistory(issueId);
      setHistory(historyData || []);

      setMessage("AI analysis completed.");
    } catch (error) {
      console.error(error);
      setError("Failed to analyze issue.");
    } finally {
      setAnalyzing(false);
    }
  };

  // --------------------------------------------------
  // Loading state
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="page">
        <p>Loading issue...</p>
      </div>
    );
  }

  // --------------------------------------------------
  // Error state
  // --------------------------------------------------

  if (error && !issue) {
    return (
      <div className="page">
        <button onClick={onBack}>
          ← Back to History
        </button>

        <p className="error">{error}</p>
      </div>
    );
  }

  // --------------------------------------------------
  // Main UI
  // --------------------------------------------------

  return (
    <div className="page">

      {/* ================================================
          PAGE HEADER
      ================================================= */}

      <div className="page-header">

        <div>
          <span className="analysis-label">
            AUTHORITY PORTAL
          </span>

          <h2>
            Issue #{issue.id}
          </h2>

          <p>
            Review and manage issue details
          </p>
        </div>

        <button onClick={onBack}>
          ← Back to History
        </button>

      </div>


      {/* ================================================
          ISSUE + AUTHORITY CONTROLS
      ================================================= */}

      <section className="card">

        <div className="issue-detail-header">

          <div>
            <h2>{issue.title}</h2>

            <p className="issue-description">
              {issue.description}
            </p>
          </div>

          <span
            className={`status-badge ${issue.status
              ?.toLowerCase()
              .replace("_", "-")}`}
          >
            {issue.status}
          </span>

        </div>


        <div className="authority-grid">

          {/* STATUS */}

          <div className="authority-field">

            <label>Status</label>

            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value)
              }
            >
              <option value="OPEN">
                OPEN
              </option>

              <option value="IN_PROGRESS">
                IN_PROGRESS
              </option>

              <option value="RESOLVED">
                RESOLVED
              </option>
            </select>

          </div>


          {/* PRIORITY */}

          <div className="authority-field">

            <label>Priority</label>

            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value)
              }
            >
              <option value="P1">
                P1
              </option>

              <option value="P2">
                P2
              </option>

              <option value="P3">
                P3
              </option>
            </select>

          </div>


          {/* TEAM */}

          <div className="authority-field">

            <label>Assigned Team</label>

            <select
              value={team}
              onChange={(event) =>
                setTeam(event.target.value)
              }
            >
              <option value="">
                UNASSIGNED
              </option>

              <option value="BACKEND">
                BACKEND
              </option>

              <option value="FRONTEND">
                FRONTEND
              </option>

              <option value="DEVOPS">
                DEVOPS
              </option>
            </select>

          </div>

        </div>


        {/* UPDATE BUTTON */}

        <button
          onClick={handleUpdate}
          disabled={saving}
        >
          {saving
            ? "Updating..."
            : "✓ Update Issue"}
        </button>


        {/* SUCCESS MESSAGE */}

        {message && (
          <p className="success-message">
            {message}
          </p>
        )}


        {/* ERROR MESSAGE */}

        {error && (
          <p className="error">
            {error}
          </p>
        )}

      </section>


      {/* ================================================
          AI ANALYSIS
      ================================================= */}

      <section className="card">

        <div className="section-header">

          <div>
            <span className="analysis-label">
              AI ANALYSIS
            </span>

            <h2>
              🤖 AI Triage
            </h2>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={analyzing}
          >
            {analyzing
              ? "Analyzing..."
              : "🤖 Analyze with AI"}
          </button>

        </div>


        {analysis ? (
          <>

            {/* AI RESULT SUMMARY */}

            <div className="result-grid">

              <div className="result-item">
                <span>
                  Category
                </span>

                <strong>
                  {analysis.category}
                </strong>
              </div>


              <div className="result-item">
                <span>
                  Severity
                </span>

                <strong>
                  {analysis.severity}
                </strong>
              </div>


              <div className="result-item">
                <span>
                  Priority
                </span>

                <strong>
                  {analysis.priority}
                </strong>
              </div>


              <div className="result-item">
                <span>
                  Confidence
                </span>

                <strong>
                  {(analysis.confidence * 100).toFixed(0)}%
                </strong>
              </div>

            </div>


            {/* POSSIBLE CAUSE */}

            <div className="analysis-section">

              <div className="analysis-section-title">
                🔍
                <h3>
                  Possible Cause
                </h3>
              </div>

              <p>
                {analysis.possible_cause}
              </p>

            </div>


            {/* RECOMMENDATION */}

            <div className="analysis-section">

              <div className="analysis-section-title">
                💡
                <h3>
                  Recommendation
                </h3>
              </div>

              <p>
                {analysis.recommendation}
              </p>

            </div>

          </>
        ) : (
          <p className="subtitle">
            No analysis loaded. Run AI analysis to
            generate triage information.
          </p>
        )}

      </section>


      {/* ================================================
          AUDIT HISTORY / ACTIVITY TIMELINE
      ================================================= */}

      <section className="history-section">

        <div className="section-heading">

          <div>
            <span className="section-label">
              AUDIT TRAIL
            </span>

            <h2>
              Activity Timeline
            </h2>

            <p>
              Complete history of changes made to
              this issue.
            </p>
          </div>

        </div>


        {history.length === 0 ? (

          <div className="empty-history">
            No activity recorded yet.
          </div>

        ) : (

          <div className="timeline">

            {history.map((event) => (

              <div
                className="timeline-item"
                key={event.id}
              >

                {/* TIMELINE MARKER */}

                <div className="timeline-marker">
                  <span />
                </div>


                {/* EVENT CARD */}

                <div className="timeline-card">

                  <div className="timeline-header">

                    <span className="timeline-event">
                      {event.event_type
                        ?.replaceAll("_", " ")}
                    </span>

                    <span className="timeline-date">
                      {event.created_at
                        ? new Date(
                            event.created_at
                          ).toLocaleString()
                        : ""}
                    </span>

                  </div>


                  <p className="timeline-description">
                    {event.description}
                  </p>


                  {/* OLD → NEW */}

                  {(event.old_value ||
                    event.new_value) && (

                    <div className="timeline-change">

                      {event.old_value && (
                        <span className="old-value">
                          {event.old_value}
                        </span>
                      )}

                      {event.old_value &&
                        event.new_value && (
                          <span className="change-arrow">
                            →
                          </span>
                        )}

                      {event.new_value && (
                        <span className="new-value">
                          {event.new_value}
                        </span>
                      )}

                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default IssueDetails;