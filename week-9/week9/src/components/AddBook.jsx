import { useState } from "react";

function AddBook() {
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      `Book Added Successfully: ${bookTitle} by ${author}`
    );
    setBookTitle("");
    setAuthor("");
    setIsbn("");
  };

  // Modern UI Style Objects
  const cardStyle = {
    background: "#ffffff",
    padding: "2.5rem",
    borderRadius: "1rem",
    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.05), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
    border: "1px solid #e2e8f0",
    maxWidth: "550px",
    margin: "0 auto",
    fontFamily: "system-ui, -apple-system, sans-serif"
  };

  const headingStyle = {
    fontSize: "1.75rem",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 1.5rem 0",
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
    color: "#475569"
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    color: "#1e293b",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s"
  };

  const buttonStyle = {
    width: "100%",
    backgroundColor: "#16a34a", // Emerald green for insertion/success actions
    color: "#ffffff",
    border: "none",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 6px -1px rgb(22 163 74 / 0.2)",
    transition: "background-color 0.2s"
  };

  const messageBoxStyle = {
    marginTop: "1.5rem",
    padding: "1rem",
    borderRadius: "0.5rem",
    backgroundColor: "#dcfce7", // Soft green notification background
    color: "#166534", // Deep green text
    fontSize: "1rem",
    fontWeight: "500",
    textAlign: "center",
    border: "1px solid #bbf7d0"
  };

  return (
    <div style={cardStyle}>
      <h2 style={headingStyle}>Add New Book</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Book Title Field */}
        <div style={formGroupStyle}>
          <label htmlFor="title" style={labelStyle}>
            Book Title:
          </label>
          <input
            id="title"
            type="text"
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
            required
            aria-label="Book Title"
            placeholder="e.g., The Alchemy of Finance"
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = "#16a34a";
              e.target.style.boxShadow = "0 0 0 3px rgb(22 163 74 / 0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#cbd5e1";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Author Field */}
        <div style={formGroupStyle}>
          <label htmlFor="author" style={labelStyle}>
            Author:
          </label>
          <input
            id="author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required 
            aria-label="Author Name"
            placeholder="e.g., George Soros"
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = "#16a34a";
              e.target.style.boxShadow = "0 0 0 3px rgb(22 163 74 / 0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#cbd5e1";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* ISBN Field */}
        <div style={formGroupStyle}>
          <label htmlFor="isbn" style={labelStyle}>
            ISBN:
          </label>
          <input
            id="isbn"
            type="text"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            required
            aria-label="ISBN Number"
            placeholder="e.g., 9780471111665"
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = "#16a34a";
              e.target.style.boxShadow = "0 0 0 3px rgb(22 163 74 / 0.15)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "#cbd5e1";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>

        {/* Submit Action Button */}
        <button 
          type="submit" 
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = "#15803d"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "#16a34a"}
        >
          Add Book
        </button>
      </form>

      {/* Upgraded Dynamic Notification Alert Block */}
      {message && (
        <div role="status" aria-live="polite" style={messageBoxStyle}>
          {message}
        </div>
      )}
    </div>
  );
}

export default AddBook;
