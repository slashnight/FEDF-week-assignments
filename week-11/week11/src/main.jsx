import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// Initializes the React root container and attaches it to the main HTML DOM nodes
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
