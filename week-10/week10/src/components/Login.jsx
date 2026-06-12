import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const loginHandler = (e) => {
    // Prevent default form behavior if a standard submit happens
    if (e && e.preventDefault) e.preventDefault();
    setIsLoggedIn(true);
    navigate("/dashboard");
  };

  // Modern UI Style Framework
  const cardStyle = {
    background: "var(--bg-card)",
    padding: "2.5rem",
    borderRadius: "1rem",
    boxShadow: "var(--shadow)",
    border: "1px solid var(--border-line)",
    maxWidth: "420px",
    margin: "4rem auto",
    fontFamily: "var(--sans-font)"
  };

  const titleStyle = {
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "var(--text-heading)",
    marginBottom: "0.5rem",
    textAlign: "center"
  };

  const subtitleStyle = {
    fontSize: "0.875rem",
    color: "var(--text-muted)",
    marginBottom: "2rem",
    textAlign: "center"
  };

  const formGroupStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    marginBottom: "1.25rem"
  };

  const labelStyle = {
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "var(--text-heading)"
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    border: "1px solid var(--border-line)",
    fontSize: "1rem",
    backgroundColor: "var(--bg-app)",
    color: "var(--text-heading)",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    width: "100%",
    backgroundColor: "#2563eb", // Deep professional blue
    color: "#ffffff",
    border: "none",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 6px -1px rgb(37 99 235 / 0.2)",
    transition: "background-color 0.2s, transform 0.1s",
    marginTop: "0.5rem"
  };

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>Library Login</h2>
      <p style={subtitleStyle}>Provide credentials to access catalog administrative functions</p>
      
      {/* Form wrapper supports keyboard entry navigation standard accessibility */}
      <form onSubmit={loginHandler}>
        <div style={formGroupStyle}>
          <label htmlFor="username" style={labelStyle}>Username:</label>
          <input 
            id="username" 
            type="text" 
            defaultValue="admin" 
            placeholder="Enter username"
            style={inputStyle}
            required
          />
        </div>

        <div style={formGroupStyle}>
          <label htmlFor="password" style={labelStyle}>Password:</label>
          <input 
            id="password" 
            type="password" 
            defaultValue="••••••••" 
            placeholder="Enter password"
            style={inputStyle}
            required
          />
        </div>

        <button 
          type="submit" 
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#1d4ed8"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#2563eb"}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
