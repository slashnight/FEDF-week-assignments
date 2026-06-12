import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import AddBook from "./components/AddBook";

function App() {
  // Common styles for clean styling layout
  const headerStyle = {
    backgroundColor: "#1e293b", // Slate dark background
    padding: "1rem 2rem",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    marginBottom: "2rem"
  };

  const navContainerStyle = {
    display: "flex",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    gap: "2rem"
  };

  const logoStyle = {
    color: "#f8fafc",
    fontSize: "1.25rem",
    fontWeight: "bold",
    marginRight: "auto",
    fontFamily: "system-ui, sans-serif"
  };

  const linkStyle = {
    color: "#cbd5e1", // Soft muted text
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem",
    fontFamily: "system-ui, sans-serif",
    transition: "color 0.2s ease-in-out",
    padding: "0.5rem 0.75rem",
    borderRadius: "0.375rem"
  };

  return (
    <BrowserRouter>
      {/* Upgraded Accessible Navigation Header */}
      <header style={headerStyle}>
        <nav style={navContainerStyle} aria-label="Main Navigation">
          <div style={logoStyle}>📚 Library Admin</div>
          
          <Link 
            to="/" 
            style={linkStyle}
            onMouseEnter={(e) => e.target.style.color = "#38bdf8"} 
            onMouseLeave={(e) => e.target.style.color = "#cbd5e1"}
          >
            Home
          </Link>
          
          <Link 
            to="/addbook" 
            style={{
              ...linkStyle,
              backgroundColor: "#2563eb", // Standout blue action button
              color: "#ffffff"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#1d4ed8"} 
            onMouseLeave={(e) => e.target.style.backgroundColor = "#2563eb"}
          >
            Add Book
          </Link>
        </nav>
      </header>

      {/* Main Container Area where the page views swap out */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addbook" element={<AddBook />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
