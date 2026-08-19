function Navbar({
  currentPage,
  onNavigate,
  user,
  onLogout,
}) {
  const isAuthority = user?.role === "AUTHORITY";

  return (
    <nav className="navbar">

      {/* =================================================
          BRAND
      ================================================= */}

      <div className="brand">

        <span className="brand-icon">
          🤖
        </span>

        <div>
          <strong>
            AI Developer Issue Triage
          </strong>

          <span>
            Engineering Operations Platform
          </span>
        </div>

      </div>


      {/* =================================================
          NAVIGATION
      ================================================= */}

      <div className="nav-links">

        {/* CREATE ISSUE */}

        <button
          className={
            currentPage === "create"
              ? "nav-button active"
              : "nav-button"
          }
          onClick={() => onNavigate("create")}
        >
          📝 Create Issue
        </button>


        {/* ISSUE HISTORY */}

        <button
          className={
            currentPage === "history"
              ? "nav-button active"
              : "nav-button"
          }
          onClick={() => onNavigate("history")}
        >
          📋 Issue History
        </button>


        {/* COMMAND CENTER
            Authority only
        */}

        {isAuthority && (
          <button
            className={
              currentPage === "dashboard"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() =>
              onNavigate("dashboard")
            }
          >
            📊 Command Center
          </button>
        )}


        {/* =================================================
            USER INFORMATION
        ================================================= */}

        <div
          className="nav-user"
          title={`${user?.name} — ${user?.role}`}
        >

          <span className="nav-user-icon">
            👤
          </span>

          <div className="nav-user-info">

            <strong>
              {user?.name}
            </strong>

            <span>
              {user?.role}
            </span>

          </div>

        </div>


        {/* =================================================
            LOGOUT
        ================================================= */}

        <button
          className="nav-button logout-button"
          onClick={onLogout}
        >
          🚪 Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;