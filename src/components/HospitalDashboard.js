import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HospitalDashboard({ activeUser, donations }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const today = new Date();
  const filtered = donations
    .map((d) => {
      const diffDays = Math.ceil((new Date(d.expiryDate) - today) / (1000 * 60 * 60 * 24));
      return { ...d, statusClass: diffDays < 0 ? "expired-blood" : diffDays <= 7 ? "expiring-soon" : "" };
    })
    .filter((d) =>
      (d.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (d.bloodType || "").toLowerCase().includes(search.toLowerCase()) ||
      (d.bloodBankId || "").toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="container">
      <h2>Hospital Dashboard</h2>
      <p className="muted">Logged in as: <strong>{activeUser.id}</strong></p>

      <div className="search-row">
        <label>Search by Name, Blood Type or BloodBank ID</label>
        <input
          className="small-search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length > 0 && (
        <table className="even-columns">
          <thead>
            <tr>
              <th>BloodBank ID</th><th>Name</th><th>Age</th><th>Blood Type</th>
              <th>Contact</th><th>Location</th><th>Donation Date</th><th>Expiry Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((d, i) => (
              <tr key={i} className={d.statusClass}>
                <td>{d.bloodBankId}</td><td>{d.name}</td><td>{d.age}</td><td>{d.bloodType}</td>
                <td>{d.contact}</td><td>{d.location}</td><td>{d.donationDate}</td><td>{d.expiryDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button className="logout-btn" onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}
