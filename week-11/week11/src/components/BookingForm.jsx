import { useState } from "react";

function BookingForm() {
  // Faculty required controlled input state tracking slots
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  
  // Custom requested premium parameters
  const [flightClass, setFlightClass] = useState("Economy");
  const [selectedSeat, setSelectedSeat] = useState("");
  const [ticketDetails, setTicketDetails] = useState(null);

  // Read environmental airline configuration from the background safe file
  const currentAirline = import.meta.env.VITE_AIRLINE_NAME || "SkyRoute Airways";

  // Mock array mapping available seating choices in the cockpit cabin
  const availableSeats = ["12A", "12B", "14C", "14D", "18A", "18F"];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedSeat) {
      alert("Please select a cabin seat before generating your boarding pass.");
      return;
    }

    // Package the controlled parameters cleanly into our summary display state object
    setTicketDetails({
      from: source,
      to: destination,
      date: travelDate,
      classType: flightClass,
      seatNumber: selectedSeat
    });

    // Wipe short-term fields back to clean empty metrics
    setSource("");
    setDestination("");
    setTravelDate("");
    setFlightClass("Economy");
    setSelectedSeat("");
  };

  // Modern Premium UI Styles
  const formCardStyle = {
    background: "var(--bg-card)",
    padding: "2.5rem",
    borderRadius: "1rem",
    boxShadow: "var(--shadow)",
    border: "1px solid var(--border-line)",
    maxWidth: "500px",
    margin: "2rem auto",
    fontFamily: "var(--sans-font)"
  };

  const titleHeaderStyle = {
    fontSize: "1.75rem",
    fontWeight: "800",
    color: "var(--text-heading)",
    marginBottom: "0.25rem",
    textAlign: "center"
  };

  const brandingSubtitleStyle = {
    fontSize: "0.875rem",
    color: "var(--text-muted)",
    marginBottom: "2rem",
    textAlign: "center",
    fontWeight: "500"
  };

  const formGroupStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    marginBottom: "1.25rem",
    textAlign: "left"
  };

  const fieldLabelStyle = {
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "var(--text-heading)"
  };

  const inputControlStyle = {
    width: "100%",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    border: "1px solid var(--border-line)",
    fontSize: "1rem",
    backgroundColor: "var(--bg-app)",
    color: "var(--text-heading)",
    boxSizing: "border-box"
  };

  const seatGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "0.5rem",
    marginTop: "0.25rem"
  };

  const actionButtonStyle = {
    width: "100%",
    backgroundColor: "#0284c7",
    color: "#ffffff",
    border: "none",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 6px -1px rgb(2 132 199 / 0.2)",
    marginTop: "0.5rem"
  };

  // Luxury Boarding Pass Ticket Container Layout
  const ticketContainerStyle = {
    marginTop: "2.5rem",
    borderRadius: "0.75rem",
    boxShadow: "var(--shadow)",
    overflow: "hidden",
    border: "2px dashed var(--border-line)",
    background: "var(--bg-card)",
    fontFamily: "var(--sans-font)"
  };

  const ticketHeaderStyle = {
    backgroundColor: "#0f172a",
    padding: "0.75rem 1.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#f8fafc"
  };

  const ticketBodyStyle = {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
    textAlign: "left"
  };

  const ticketGridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem"
  };

  const ticketLabelStyle = {
    fontSize: "0.7rem",
    fontWeight: "700",
    color: "var(--text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.05em"
  };

  const ticketValueStyle = {
    fontSize: "1.15rem",
    fontWeight: "800",
    color: "var(--text-heading)",
    marginTop: "0.15rem"
  };

  return (
    <div style={formCardStyle}>
      <h2 style={titleHeaderStyle}>Flight Booking</h2>
      <div style={brandingSubtitleStyle}>Welcome to the {currentAirline} Terminal</div>

      <form onSubmit={handleSubmit}>
        {/* Source City Controlled Input */}
        <div style={formGroupStyle}>
          <label htmlFor="source-input" style={fieldLabelStyle}>Source City:</label>
          <input
            id="source-input"
            type="text"
            placeholder="e.g., Hyderabad (HYD)"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            required
            aria-label="Source City"
            style={inputControlStyle}
          />
        </div>

        {/* Destination City Controlled Input */}
        <div style={formGroupStyle}>
          <label htmlFor="destination-input" style={fieldLabelStyle}>Destination City:</label>
          <input
            id="destination-input"
            type="text"
            placeholder="e.g., Delhi (DEL)"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
            aria-label="Destination City"
            style={inputControlStyle}
          />
        </div>

        {/* Travel Date Controlled Input */}
        <div style={formGroupStyle}>
          <label htmlFor="date-input" style={fieldLabelStyle}>Departure Date:</label>
          <input
            id="date-input"
            type="date"
            value={travelDate}
            onChange={(e) => e.target.value ? setTravelDate(e.target.value) : null}
            required
            aria-label="Travel Date"
            style={inputControlStyle}
          />
        </div>

        {/* 🌟 NEW FEATURE: Flight Class Dropdown Selector */}
        <div style={formGroupStyle}>
          <label htmlFor="class-select" style={fieldLabelStyle}>Cabin Class:</label>
          <select
            id="class-select"
            value={flightClass}
            onChange={(e) => setFlightClass(e.target.value)}
            style={inputControlStyle}
          >
            <option value="Economy">Economy Class</option>
            <option value="Business">Business Class</option>
            <option value="First Class">First Class Luxury</option>
          </select>
        </div>

        {/* 🌟 NEW FEATURE: Interactive Seat Selector Buttons */}
        <div style={formGroupStyle}>
          <label style={fieldLabelStyle}>Select Passenger Seat:</label>
          <div style={seatGridStyle}>
            {availableSeats.map((seat) => {
              const isSelected = selectedSeat === seat;
              return (
                <button
                  key={seat}
                  type="button"
                  onClick={() => setSelectedSeat(seat)}
                  style={{
                    padding: "0.5rem",
                    fontSize: "0.9rem",
                    fontWeight: "700",
                    borderRadius: "0.375rem",
                    border: "1px solid var(--border-line)",
                    cursor: "pointer",
                    backgroundColor: isSelected ? "#0284c7" : "var(--bg-app)",
                    color: isSelected ? "#ffffff" : "var(--text-heading)",
                    boxShadow: "none"
                  }}
                >
                  💺 {seat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ticket Submission Processing Button */}
        <button 
          type="submit" 
          style={actionButtonStyle}
          onMouseEnter={(e) => { e.target.style.backgroundColor = "#0369a1"; }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = "#0284c7"; }}
        >
          Book Ticket
        </button>
      </form>

      {/* Upgraded Luxury Digital Boarding Pass Ticket View */}
      {ticketDetails && (
        <div style={ticketContainerStyle} role="status" aria-live="polite">
          {/* Ticket Header Bar */}
          <div style={ticketHeaderStyle}>
            <span style={{ fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.1em" }}>BOARDING PASS</span>
            <span style={{ fontSize: "0.85rem", fontWeight: "800", color: "#38bdf8" }}>{currentAirline}</span>
          </div>

          {/* Ticket Information Body - Terminal Fields Completely Removed */}
          <div style={ticketBodyStyle}>
            <div style={{ color: "#16a34a", fontWeight: "700", fontSize: "0.95rem", borderBottom: "1px solid var(--border-line)", paddingBottom: "0.5rem" }}>
              ✓ Flight Booked Successfully!
            </div>

            <div style={ticketGridStyle}>
              <div>
                <div style={ticketLabelStyle}>From (Source)</div>
                <div style={ticketValueStyle}>{ticketDetails.from}</div>
              </div>
              <div>
                <div style={ticketLabelStyle}>To (Destination)</div>
                <div style={ticketValueStyle}>{ticketDetails.to}</div>
              </div>
            </div>

            <div style={ticketGridStyle}>
              <div>
                <div style={ticketLabelStyle}>Departure Date</div>
                <div style={ticketValueStyle}>{ticketDetails.date}</div>
              </div>
              <div>
                <div style={ticketLabelStyle}>Cabin / Seat Allocation</div>
                <div style={{ ...ticketValueStyle, color: "#0284c7" }}>
                  {ticketDetails.classType} — {ticketDetails.seatNumber}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingForm;
