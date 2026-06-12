import React from "react";
import { Link } from "react-router-dom";

function Home() {
  // Styling Objects for a clean modern Dashboard
  const containerStyle = {
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#1e293b",
    lineHeight: "1.5"
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "2.5rem",
    borderRadius: "1rem",
    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
    border: "1px solid #e2e8f0",
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center"
  };

  const h1Style = {
    fontSize: "2.5rem",
    fontWeight: "800",
    color: "#0f172a",
    letterSpacing: "-0.025em",
    margin: "0 0 0.5rem 0"
  };

  const h3Style = {
    fontSize: "1.25rem",
    fontWeight: "400",
    color: "#64748b",
    margin: "0 0 2rem 0"
  };

  const buttonStyle = {
    display: "inline-block",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
    padding: "0.75rem 1.5rem",
    borderRadius: "0.5rem",
    boxShadow: "0 4px 6px -1px rgb(37 99 235 / 0.2)",
    transition: "all 0.2s"
  };

  const statsGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
    marginTop: "3rem",
    maxWidth: "800px",
    marginInline: "auto"
  };

  const statItemStyle = {
    background: "#f8fafc",
    padding: "1.25rem",
    borderRadius: "0.75rem",
    border: "1px solid #f1f5f9"
  };

  return (
    <div style={containerStyle}>
      {/* Main Accessible Landing Section */}
      <main style={cardStyle} aria-labelledby="main-heading">
        <h1 id="main-heading" style={h1Style}>Library Management System</h1>
        <h3 style={h3Style}>Welcome to Library Portal</h3>
        
        {/* Dynamic Action Button to route over to insertion */}
        <Link 
          to="/addbook" 
          style={buttonStyle}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#1d4ed8";
            e.target.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "#2563eb";
            e.target.style.transform = "translateY(0)";
          }}
        >
          Manage Catalog &rarr;
        </Link>
      </main>

      {/* Visual Decorative Dashboard Elements */}
      <section style={statsGridStyle} aria-label="Quick Statistics">
        <div style={statItemStyle}>
          <div style={{ fontSize: "1.75rem", fontWeight: "700", color: "#2563eb" }}>12,450</div>
          <div style={{ fontSize: "0.875rem", color: "#64748b", fontWeight: "500" }}>Total Books</div>
        </div>
        <div style={statItemStyle}>
          <div style={{ fontSize: "1.75rem", fontWeight: "700", color: "#16a34a" }}>1,120</div>
          <div style={{ fontSize: "0.875rem", color: "#64748b", fontWeight: "500" }}>Active Borrowers</div>
        </div>
        <div style={statItemStyle}>
          <div style={{ fontSize: "1.75rem", fontWeight: "700", color: "#ea580c" }}>42</div>
          <div style={{ fontSize: "0.875rem", color: "#64748b", fontWeight: "500" }}>Pending Additions</div>
        </div>
      </section>
    </div>
  );
}

export default Home;
