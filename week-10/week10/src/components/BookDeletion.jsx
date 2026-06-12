import { useState } from "react";

function BookDeletion() {
  const [books, setBooks] = useState([
    { id: 1, title: "Java Programming" },
    { id: 2, title: "Python Fundamentals" },
    { id: 3, title: "React Development" }
  ]);

  const [loading, setLoading] = useState(false);

  const deleteBook = async (id) => {
    setLoading(true);

    // Simulating API Call
    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    setBooks(
      books.filter(book => book.id !== id)
    );

    setLoading(false);
  };

  // Modern Enterprise UI Layout Styles
  const moduleLayout = {
    fontFamily: "var(--sans-font)",
    color: "var(--text-heading)",
    maxWidth: "800px",
    margin: "2rem auto",
    padding: "0 1rem"
  };

  const titleHeaderStyle = {
    fontSize: "1.75rem",
    fontWeight: "800",
    color: "var(--text-heading)",
    marginBottom: "1.5rem",
    textAlign: "center"
  };

  const statusBannerStyle = {
    padding: "1rem 1.5rem",
    borderRadius: "0.75rem",
    backgroundColor: "#fef3c7", // Amber loading alert background
    color: "#92400e", // Rich dark amber alert text
    border: "1px solid #fde68a",
    fontSize: "1rem",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginBottom: "1.5rem",
    boxShadow: "var(--shadow)"
  };

  const listContainerStyle = {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "1rem"
  };

  const bookRowCardStyle = {
    background: "var(--bg-card)",
    padding: "1.25rem 1.5rem",
    borderRadius: "0.75rem",
    border: "1px solid var(--border-line)",
    boxShadow: "var(--shadow)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "transform 0.15s, border-color 0.15s"
  };

  const itemTitleStyle = {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "var(--text-heading)"
  };

  const deleteActionButtonStyle = {
    backgroundColor: "#ef4444", // Modern cherry warning red
    color: "#ffffff",
    border: "none",
    padding: "0.5rem 1.25rem",
    borderRadius: "0.5rem",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.15s",
    boxShadow: "0 2px 4px rgb(239 68 68 / 0.15)"
  };

  const emptyPlaceholderStyle = {
    textAlign: "center",
    padding: "3rem 1rem",
    color: "var(--text-muted)",
    background: "var(--bg-card)",
    borderRadius: "1rem",
    border: "1px dashed var(--border-line)"
  };

  return (
    <div style={moduleLayout}>
      <h2 style={titleHeaderStyle}>Book Deletion System</h2>

      {/* Accessible Live Region to Announce Dynamic Network Requests */}
      {loading && (
        <div role="status" aria-live="assertive" style={statusBannerStyle}>
          <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>⏳</span> 
          Deleting Book from remote records inventory database...
        </div>
      )}

      {books.length > 0 ? (
        <ul style={listContainerStyle}>
          {books.map(book => (
            <li 
              key={book.id} 
              style={bookRowCardStyle}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "#ef4444"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border-line)"}
            >
              <span style={itemTitleStyle}>{book.title}</span>

              <button
                disabled={loading}
                style={{
                  ...deleteActionButtonStyle,
                  opacity: loading ? 0.5 : 1,
                  cursor: loading ? "not-allowed" : "pointer"
                }}
                onClick={() => deleteBook(book.id)}
                onMouseEnter={(e) => { if(!loading) e.target.style.backgroundColor = "#dc2626" }}
                onMouseLeave={(e) => { if(!loading) e.target.style.backgroundColor = "#ef4444" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div style={emptyPlaceholderStyle}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📭</div>
          <p>No titles remaining inside this display catalog index index directory.</p>
        </div>
      )}
    </div>
  );
}

export default BookDeletion;
