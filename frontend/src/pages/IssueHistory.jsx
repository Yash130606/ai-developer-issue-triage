import { useEffect, useMemo, useState } from "react";
import { getIssues } from "../services/api";

function IssueHistory({ onSelectIssue }) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [teamFilter, setTeamFilter] = useState("ALL");

  const loadIssues = async () => {
    try {
      setLoading(true);

      const data = await getIssues();

      setIssues(data);
      setError("");
    } catch (error) {
      console.error(error);
      setError("Failed to load issues.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIssues();
  
    const interval = setInterval(() => {
      loadIssues();
    }, 15000);
  
    return () => clearInterval(interval);
  }, []);

  const teams = useMemo(() => {
    return [
      "ALL",
      ...new Set(
        issues
          .map((issue) => issue.assigned_team)
          .filter(Boolean)
      ),
    ];
  }, [issues]);

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchesSearch =
        issue.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        issue.description
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" ||
        issue.status === statusFilter;

      const matchesPriority =
        priorityFilter === "ALL" ||
        issue.priority === priorityFilter;

      const matchesTeam =
        teamFilter === "ALL" ||
        issue.assigned_team === teamFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesTeam
      );
    });
  }, [
    issues,
    search,
    statusFilter,
    priorityFilter,
    teamFilter,
  ]);

  if (loading) {
    return (
      <div className="page">
        <h2>📋 Issue History</h2>
        <p>Loading issues...</p>
      </div>
    );
  }

  return (
    <div className="page">

      <div className="page-header">

        <div>
          <span className="analysis-label">
            OPERATIONS
          </span>

          <h2>📋 Issue History</h2>

          <p>
            Review and manage all developer issues
          </p>
        </div>

        <button onClick={loadIssues}>
          ↻ Refresh
        </button>

      </div>


      {error && (
        <p className="error">
          {error}
        </p>
      )}


      <section className="card">

        <div className="filters">

          <input
            type="text"
            placeholder="Search issues..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">
              In Progress
            </option>
            <option value="RESOLVED">
              Resolved
            </option>
          </select>

          <select
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value)
            }
          >
            <option value="ALL">All Priorities</option>
            <option value="P1">P1</option>
            <option value="P2">P2</option>
            <option value="P3">P3</option>
          </select>

          <select
            value={teamFilter}
            onChange={(event) =>
              setTeamFilter(event.target.value)
            }
          >
            {teams.map((team) => (
              <option key={team} value={team}>
                {team === "ALL"
                  ? "All Teams"
                  : team}
              </option>
            ))}
          </select>

        </div>


        <div className="table-wrapper">

          <table className="issue-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Issue</th>
                <th>Priority</th>
                <th>Severity</th>
                <th>Team</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredIssues.map((issue) => (
                <tr
                key={issue.id}
                className="issue-row"
                onClick={() => onSelectIssue(issue.id)}
              >

                  <td>
                    #{issue.id}
                  </td>

                  <td>
                    <strong>
                      {issue.title}
                    </strong>

                    <small>
                      {issue.description}
                    </small>
                  </td>

                  <td>
                    <span
                      className={`priority-badge ${issue.priority?.toLowerCase()}`}
                    >
                      {issue.priority || "—"}
                    </span>
                  </td>

                  <td>
                    {issue.severity || "—"}
                  </td>

                  <td>
                    {issue.assigned_team || "UNASSIGNED"}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${issue.status?.toLowerCase().replace("_", "-")}`}
                    >
                      {issue.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        {filteredIssues.length === 0 && (
          <div className="empty-state">
            No issues match your filters.
          </div>
        )}

      </section>

    </div>
  );
}

export default IssueHistory;