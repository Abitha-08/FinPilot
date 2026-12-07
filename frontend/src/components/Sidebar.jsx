
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="finpilot-sidebar">

      <div className="sidebar-brand">
        <span className="brand-icon">F</span>
        <h2>FinPilot</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">GENERAL</p>

        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/income" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>↗</span> Income
        </NavLink>

        <NavLink to="/expense" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>↙</span> Expenses
        </NavLink>

        <NavLink to="/balance" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>◈</span> Balance
        </NavLink>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">TOOLS</p>

        <NavLink to="/analytics" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>▥</span> Analytics
        </NavLink>

        <NavLink to="/savings" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>◎</span> Savings Overview
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <p>Personal Finance Management</p>
        <strong>FinPilot v1.0</strong>
      </div>

    </aside>
  );
}

export default Sidebar;
