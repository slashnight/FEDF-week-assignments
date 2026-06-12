import BookingForm from "./components/BookingForm";

function App() {
  // Reading the environmental airline configuration from the background safe file
  const airlineName = import.meta.env.VITE_AIRLINE_NAME || "SkyRoute Airways";

  // Modern UI Style Specifications
  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "4rem 1.5rem",
    fontFamily: "var(--sans-font)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    boxSizing: "border-box"
  };

  const headerPanelStyle = {
    textAlign: "center",
    marginBottom: "3rem"
  };

  const bannerTitleStyle = {
    fontSize: "3rem",
    fontWeight: "900",
    color: "var(--text-heading)",
    letterSpacing: "-0.03em",
    margin: "0 0 0.75rem 0",
    textTransform: "uppercase",
    textShadow: "0 4px 12px rgba(0, 0, 0, 0.05)"
  };

  const subtextStyle = {
    fontSize: "1.1rem",
    color: "var(--text-muted)",
    fontWeight: "600",
    letterSpacing: "0.02em",
    margin: 0,
    textTransform: "uppercase"
  };

  return (
    <div style={containerStyle}>
      {/* Landmarked Header Section for Screen Readers Accessibility */}
      <header style={headerPanelStyle}>
        <h1 style={bannerTitleStyle}>{airlineName}</h1>
        <p style={subtextStyle}>Digital Self-Service Reservation Terminal Portal</p>
        <div style={{ 
          width: "60px", 
          height: "4px", 
          backgroundColor: "#0284c7", 
          margin: "1.5rem auto 0 auto", 
          borderRadius: "9999px" 
        }} />
      </header>

      {/* Main Workspace Frame rendering your Kiosk Form Component */}
      <main>
        <BookingForm />
      </main>
    </div>
  );
}

export default App;
