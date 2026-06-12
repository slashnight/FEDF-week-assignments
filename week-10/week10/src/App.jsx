import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import BookDeletion from "./components/BookDeletion";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Modern Navigation Bar Styles
  const navbarStyle = {
    backgroundColor: "#0f172a", // Dark slate theme header background
    padding: "1rem 2rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    marginBottom: "2rem",
    fontFamily: "var(--sans-font)"
  };

  const navContainerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1000px",
    margin: "0 auto"
  };

  const logoStyle = {
    color: "#f8fafc",
    fontSize: "1.25rem",
    fontWeight: "700",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem"
  };

  const navLinksGroupStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem"
  };

  const menuLinkStyle = {
    color: "#cbd5e1",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: "500",
    transition: "color 0.15s"
  };

  const logoutButtonStyle = {
    backgroundColor: "transparent",
    border: "1px solid #ef4444",
    color: "#ef4444",
    padding: "0.4rem 1rem",
    borderRadius: "0.375rem",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.15s"
  };

  return (
    <BrowserRouter>
      {/* Persistent App Header - Displays Admin controls dynamically when authorized */}
      <header style={navbarStyle}>
        <div style={navContainerStyle}>
          <Link to={isLoggedIn ? "/dashboard" : "/"} style={logoStyle}>
            <span>📚</span> Library Management Admin
          </Link>
          
          {isLoggedIn && (
            <nav style={navLinksGroupStyle} aria-label="Administrative Navigation">
              <Link 
                to="/dashboard" 
                style={menuLinkStyle}
                onMouseEnter={(e) => e.target.style.color = "#38bdf8"}
                onMouseLeave={(e) => e.target.style.color = "#cbd5e1"}
              >
                Dashboard
              </Link>
              <Link 
                to="/deletebook" 
                style={menuLinkStyle}
                onMouseEnter={(e) => e.target.style.color = "#38bdf8"}
                onMouseLeave={(e) => e.target.style.color = "#cbd5e1"}
              >
                Delete Management
              </Link>
              <button 
                style={logoutButtonStyle}
                onClick={() => setIsLoggedIn(false)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#ef4444";
                  e.target.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "#ef4444";
                }}
              >
                Logout
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main viewport frame container */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1rem" }}>
        <Routes>
          <Route
            path="/"
            element={<Login setIsLoggedIn={setIsLoggedIn} />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/deletebook"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <BookDeletion />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
