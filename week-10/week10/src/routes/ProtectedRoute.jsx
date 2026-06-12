import { Navigate } from "react-router-dom";

function ProtectedRoute({ isLoggedIn, children }) {
  // If the authentication check is explicitly undefined, display a clean loading fallback layout
  if (isLoggedIn === undefined) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "50vh", 
        fontFamily: "var(--sans-font)",
        color: "var(--text-muted)"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem", animation: "pulse 1.5s infinite" }}>🔒</div>
          <div>Verifying credentials clearance...</div>
        </div>
      </div>
    );
  }

  // The Checkpoint: If not authenticated, redirect straight to the login route entrance path
  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }

  // Security check passed: Render the protected dashboard sub-page components safely
  return children;
}

export default ProtectedRoute;
