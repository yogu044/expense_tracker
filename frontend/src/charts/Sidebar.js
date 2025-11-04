import React from "react";
import { NavLink } from "react-router-dom";
import "../css/side.css";

export default function Sidebar() {
  const token = localStorage.getItem("token");

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">GROWFI</h2>
      <nav className="sidebar-nav">
        {token ? (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Dashboard
            </NavLink>

            <NavLink to="/income-form" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Income Form
            </NavLink>

            <NavLink to="/expense-form" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Expense Form
            </NavLink>

            <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Services
            </NavLink>

            <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Profile
            </NavLink>
          </>
        ) : (
          <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Login
          </NavLink>
        )}
        <div className="nav-divider"></div>
      </nav>
    </div>
  );
}
