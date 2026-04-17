import React, { useState } from "react";

export default function DonateBlood({ activeUser, donations, setDonations, closeForm }) {
  const [form, setForm] = useState({
    name: "", age: "", bloodType: "", contact: "", location: "", donationDate: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const donationDate = form.donationDate || new Date().toISOString().split("T")[0];
    const expiry = new Date(donationDate);
    expiry.setDate(expiry.getDate() + 42);
    const expiryDate = expiry.toISOString().split("T")[0];

    setDonations([...donations, { ...form, bloodBankId: activeUser.id, donationDate, expiryDate }]);
    setForm({ name: "", age: "", bloodType: "", contact: "", location: "", donationDate: "" });
    closeForm();
  };

  return (
    <form className="donation-form bordered-form" onSubmit={handleSubmit}>
      <label>Name</label>
      <input name="name" value={form.name} onChange={handleChange} required />

      <label>Age</label>
      <input type="number" name="age" value={form.age} onChange={handleChange} required />

      <label>Blood Type</label>
      <select name="bloodType" value={form.bloodType} onChange={handleChange} required>
        <option value="">Select</option>
        <option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>Rh-NULL</option>
        <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
      </select>

      <label>Contact</label>
      <input name="contact" value={form.contact} onChange={handleChange} required />

      <label>Location</label>
      <input name="location" value={form.location} onChange={handleChange} required />

      <label>Donation Date</label>
      <input type="date" name="donationDate" value={form.donationDate} onChange={handleChange} required />

      <button type="submit">Submit Donation</button>
    </form>
  );
}
