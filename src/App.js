import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import BloodBankDashboard from "./components/BloodBankDashboard";
import HospitalDashboard from "./components/HospitalDashboard";

export default function App() {
  const [accounts, setAccounts] = useState([]); // registered users
  const [activeUser, setActiveUser] = useState(null); // currently logged in user
  const [donations, setDonations] = useState([]); // all donations

  // Add new account after signup
  const addAccount = (account) => setAccounts([...accounts, account]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Login
              setActiveUser={setActiveUser}
              accounts={accounts} // pass accounts to validate login
            />
          }
        />
        <Route path="/signup" element={<Signup addAccount={addAccount} />} />
        <Route
          path="/bloodbank-dashboard"
          element={
            <BloodBankDashboard
              activeUser={activeUser}
              donations={donations}
              setDonations={setDonations}
            />
          }
        />
        <Route
          path="/hospital-dashboard"
          element={
            <HospitalDashboard
              activeUser={activeUser}
              donations={donations}
            />
          }
        />
      </Routes>
    </Router>
  );
}
