import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ addAccount }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("bloodbank");
  const [form, setForm] = useState({
    id: "",
    name: "",
    location: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();
    addAccount({ ...form, role });
    alert(`${role === "bloodbank" ? "Blood Bank" : "Hospital"} registered successfully!`);
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSignup} className="bordered-form">
        <label>Register as</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="bloodbank">Blood Bank</option>
          <option value="hospital">Hospital</option>
        </select>

        <label>{role === "bloodbank" ? "Blood Bank ID" : "Hospital ID"}</label>
        <input name="id" value={form.id} onChange={handleChange} required />

        {role === "hospital" && (
          <>
            <label>Hospital Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </>
        )}

        <label>Location</label>
        <input name="location" value={form.location} onChange={handleChange} required />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}
