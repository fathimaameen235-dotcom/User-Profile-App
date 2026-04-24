import React, { useState } from "react";
import UserProfile from "./UserProfile";
import "./App.css";

function App() {
  const [name, setName] = useState("John Doe");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>User Profile Management</h1>

      <UserProfile name={name} />

      <br />

      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Enter your name"
      />
    </div>
  );
}

export default App;