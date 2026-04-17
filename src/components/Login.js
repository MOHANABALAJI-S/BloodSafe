import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setActiveUser, accounts }) {
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("bloodbank"); // default role

  const handleLogin = (e) => {
    e.preventDefault();

    // Find a matching account
    const user = accounts.find(
      (acc) => acc.id === id.trim() && acc.password === password && acc.role === role
    );

    if (user) {
      setActiveUser(user);
      if (role === "bloodbank") navigate("/bloodbank-dashboard");
      else navigate("/hospital-dashboard");
    } else {
      alert("Invalid ID, password, or role. Please register first.");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="bordered-form">
        <label>Login as</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="bloodbank">Blood Bank</option>
          <option value="hospital">Hospital</option>
        </select>

        <label>ID</label>
        <input
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder={role === "bloodbank" ? "Enter Blood Bank ID" : "Enter Hospital ID"}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p className="muted">
        Don’t have an account?{" "}
        <span className="link" onClick={() => navigate("/signup")}>
          Sign Up
        </span>
      </p>
    </div>
  );
}
