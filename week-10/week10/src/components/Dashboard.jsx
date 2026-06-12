import { Link } from "react-router-dom";

function Dashboard() {
  // Modern Admin UI Layout Style Configuration
  const consoleStyle = {
    fontFamily: "var(--sans-font)",
    color: "var(--text-heading)",
    maxWidth: "1000px",
    margin: "2rem auto",
    padding: "0 1rem"
  };

  const headerPanelStyle = {
    background: "var(--bg-card)",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "var(--shadow)",
    border: "1px solid var(--border-line)",
    marginBottom: "2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const titleStyle = {
    fontSize: "2rem",
    fontWeight: "800",
    color: "var(--text-heading)",
    margin: 0
  };

  const subtitleStyle = {
    fontSize: "0.875rem",
    color: "var(--text-muted)",
    marginTop: "0.25rem"
  };

  const gridContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "1.5rem"
  };

  const actionCardStyle = {
    background: "var(--bg-card)",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "var(--shadow)",
    border: "1px solid var(--border-line)",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    transition: "transform 0.2s, border-color 0.2s"
  };

  const linkButtonStyle = {
    display: "block",
    textAlign: "center",
    backgroundColor: "#dc2626", // Security-alert dark crimson red for deletion path entries
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    padding: "0.75rem 1.25rem",
    borderRadius: "0.5rem",
    boxShadow: "0 4px 6px -1px rgb(220 38 38 / 0.2)",
    transition: "background-color 0.2s"
  };

  const statCardStyle = {
    background: "var(--bg-card)",
    padding: "1.5rem",
    borderRadius: "1rem",
    border: "1px solid var(--border-line)",
    boxShadow: "var(--shadow)"
  };

  return (
    <div style={consoleStyle}>
      {/* Top Main Accessible Landmarked Header Dashboard Board */}
      <header style={headerPanelStyle}>
        <div>
          <h2 style={titleStyle}>Librarian Dashboard</h2>
          <div style={subtitleStyle}>System Administrative Control Console Panel</div>
        </div>
        <div style={{ padding: "0.5rem 1rem", background: "#dcfce7", color: "#156534", borderRadius: "2rem", fontSize: "0.875rem", fontWeight: "600" }}>
          ● System Active (Admin Mode)
        </div>
      </header>

      {/* Grid containing Admin Functions and Catalog Health Check Metrics */}
      <main style={gridContainerStyle}>
        {/* The Action Card containing your Faculty Link Rule */}
        <div style={actionCardStyle}>
          <div style={{ fontSize: "1.25rem", fontWeight: "700" }}>Catalog Shredder Operations</div>
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", margin: 0 }}>
            Authorized portal to execute book deletions and update active indices.
          </p>
          
          <Link 
            to="/deletebook" 
            style={linkButtonStyle}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#b91c1c"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#dc2626"}
          >
            Delete Books
          </Link>
        </div>

        {/* Decorative Grid Metrics for Professional Design */}
        <div style={statCardStyle}>
          <div style={{ fontSize: "0.875rem", color: "var(--text-muted)", fontWeight: "600" }}>OPERATIONAL INDEX STATUS</div>
          <div style={{ fontSize: "2.25rem", fontWeight: "800", color: "#2563eb", marginTop: "0.5rem" }}>OK</div>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", margin: "0.5rem 0 0 0" }}>All background repository synchronization streams active.</p>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
