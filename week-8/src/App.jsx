import React from "react";
import Weather from "./components/Weather";
import "./App.css"; // Ensures your global card layouts are connected

function App() {
  return (
    <div className="app-wrapper">
      <Weather />
    </div>
  );
}

export default App;
