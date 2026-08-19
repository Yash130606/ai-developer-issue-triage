import { useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import CreateIssue from "./pages/CreateIssue";
import Dashboard from "./pages/Dashboard";
import IssueHistory from "./pages/IssueHistory";
import IssueDetails from "./pages/IssueDetails";
import Login from "./components/Login";

function App() {
  const [currentPage, setCurrentPage] = useState("create");
  const [selectedIssueId, setSelectedIssueId] = useState(null);

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");

    return storedUser
      ? JSON.parse(storedUser)
      : null;
  });

  const handleLogin = (result) => {
    setUser({
      user_id: result.user_id,
      name: result.name,
      role: result.role,
    });

    setCurrentPage("create");
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    setUser(null);
    setCurrentPage("create");
  };

  const renderPage = () => {
    if (currentPage === "dashboard") {
      return <Dashboard />;
    }

    if (currentPage === "details") {
      return (
        <IssueDetails
          issueId={selectedIssueId}
          onBack={() => setCurrentPage("history")}
        />
      );
    }

    if (currentPage === "history") {
      return (
        <IssueHistory
          onSelectIssue={(issueId) => {
            setSelectedIssueId(issueId);
            setCurrentPage("details");
          }}
        />
      );
    }

    return <CreateIssue />;
  };

  // 🔐 User is not logged in
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // ✅ User is logged in
  return (
    <div className="app">

      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="container">
        {renderPage()}
      </main>

    </div>
  );
}

export default App;