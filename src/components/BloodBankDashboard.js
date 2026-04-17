import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DonateBlood from "./DonateBlood";

export default function BloodBankDashboard({ activeUser, donations, setDonations }) {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const today = new Date();
  const filtered = donations
    .filter((d) => d.bloodBankId === activeUser.id)
    .filter(
      (d) =>
        (d.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (d.bloodType || "").toLowerCase().includes(search.toLowerCase())
    )
    .map((d) => {
      const expiry = new Date(d.expiryDate);
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
      let statusClass = "";
      if (diffDays < 0) statusClass = "expired-blood";
      else if (diffDays <= 7) statusClass = "expiring-soon";
      return { ...d, statusClass };
    });
  return (
    <div className="container">
      <h2>Blood Bank Dashboard</h2>
      <p className="muted">Logged in as: <strong>{activeUser.id}</strong></p>

      {!showForm && (
        <div className="search-row">
          <label>Search by Name or Blood Type</label>
          <input
            className="small-search"
            placeholder="Enter Name or Blood Type"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      )}

      {!showForm && <button onClick={() => setShowForm(true)}>Donate Blood</button>}

      {showForm && (
        <DonateBlood
          setDonations={setDonations}
          donations={donations}
          activeUser={activeUser}
          closeForm={() => setShowForm(false)}
        />
      )}

      {filtered.length > 0 && (
        <>
          <h3>My Donations</h3>
          <table className="even-columns">
            <thead>
              <tr>
                <th>Name</th><th>Age</th><th>Blood Type</th><th>Contact</th>
                <th>Location</th><th>Donation Date</th><th>Expiry Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d, i) => (
                <tr key={i} className={d.statusClass}>
                  <td>{d.name}</td><td>{d.age}</td><td>{d.bloodType}</td><td>{d.contact}</td>
                  <td>{d.location}</td><td>{d.donationDate}</td><td>{d.expiryDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
      <button className="logout-btn" onClick={() => navigate("/")}>Logout</button>
    </div>
  );
}
