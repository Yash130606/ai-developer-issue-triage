import { useEffect, useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { getIssues } from "../services/api";
import StatCard from "../components/StatCard";

const STATUS_COLORS = {
    Open: "#3b82f6",
    "In Progress": "#f59e0b",
    Resolved: "#22c55e",
  };
  
  const PRIORITY_COLORS = {
    P1: "#ef4444",
    P2: "#f59e0b",
    P3: "#22c55e",
  };
  
  const TEAM_COLORS = {
    BACKEND: "#8b5cf6",
    FRONTEND: "#3b82f6",
    DEVOPS: "#eab308",
    UNASSIGNED: "#94a3b8",
  };

function Dashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadIssues = async () => {
    try {
      setLoading(true);
      const data = await getIssues();
      setIssues(data);
      setLastUpdated(new Date());
      setError("");
    } catch (error) {
      console.error(error);
      setError("Failed to load issue data.");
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

  const statistics = useMemo(() => {
    return {
      total: issues.length,

      open: issues.filter(
        (issue) => issue.status === "OPEN"
      ).length,

      inProgress: issues.filter(
        (issue) => issue.status === "IN_PROGRESS"
      ).length,

      resolved: issues.filter(
        (issue) => issue.status === "RESOLVED"
      ).length,
    };
  }, [issues]);

  const statusData = [
    {
      name: "Open",
      value: statistics.open,
    },
    {
      name: "In Progress",
      value: statistics.inProgress,
    },
    {
      name: "Resolved",
      value: statistics.resolved,
    },
  ];

  const priorityData = [
    {
      name: "P1",
      value: issues.filter(
        (issue) => issue.priority === "P1"
      ).length,
    },
    {
      name: "P2",
      value: issues.filter(
        (issue) => issue.priority === "P2"
      ).length,
    },
    {
      name: "P3",
      value: issues.filter(
        (issue) => issue.priority === "P3"
      ).length,
    },
  ];

  const teamCounts = {};

  issues.forEach((issue) => {
    const team = issue.assigned_team || "UNASSIGNED";

    teamCounts[team] =
      (teamCounts[team] || 0) + 1;
  });

  const teamData = Object.entries(teamCounts).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  if (loading) {
    return (
      <div className="page">
        <h2>📊 Command Center</h2>
        <p>Loading issue data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>📊 Command Center</h2>
        <p className="error">{error}</p>

        <button onClick={loadIssues}>
          Retry
        </button>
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

          <h2>📊 Triage Command Center</h2>

          <p>
  Operational overview of developer issues
</p>

{lastUpdated && (
  <small className="last-updated">
    Last synchronized:{" "}
    {lastUpdated.toLocaleTimeString()}
  </small>
)}
        </div>

        <button onClick={loadIssues}>
          ↻ Refresh
        </button>
      </div>


      {/* Statistics */}

      <div className="stats-grid">

        <StatCard
          title="Total Issues"
          value={statistics.total}
          description="All tracked issues"
        />

        <StatCard
          title="Open"
          value={statistics.open}
          description="Awaiting action"
        />

        <StatCard
          title="In Progress"
          value={statistics.inProgress}
          description="Currently being handled"
        />

        <StatCard
          title="Resolved"
          value={statistics.resolved}
          description="Successfully resolved"
        />

      </div>


      {/* Charts */}

      <div className="dashboard-grid">

        <section className="dashboard-card">

          <h3>Issue Status</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>

              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell
                  key={`status-${index}`}
                  fill={STATUS_COLORS[entry.name]}
                />
                ))}
              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>
          </ResponsiveContainer>

        </section>


        <section className="dashboard-card">

          <h3>Priority Distribution</h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={priorityData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar dataKey="value">
  {priorityData.map((entry, index) => (
    <Cell
      key={`priority-${index}`}
      fill={PRIORITY_COLORS[entry.name]}
    />
  ))}
</Bar>

            </BarChart>

          </ResponsiveContainer>

        </section>

      </div>


      {/* Team Distribution */}

      <section className="dashboard-card">

        <h3>👥 Issues by Assigned Team</h3>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <BarChart data={teamData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar dataKey="value">
  {teamData.map((entry, index) => (
    <Cell
      key={`team-${index}`}
      fill={TEAM_COLORS[entry.name] || "#64748b"}
    />
  ))}
</Bar>

          </BarChart>

        </ResponsiveContainer>

      </section>

    </div>
  );
}

export default Dashboard;