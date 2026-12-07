
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      navigate("/");
    }
  }

  return (
    <nav className="finpilot-navbar">
      <div className="navbar-left">
        <h2>FinPilot</h2>
        <span>Personal Finance Dashboard</span>
      </div>

      <div className="navbar-right">
        <div className="navbar-status">
          <span className="status-dot"></span>
          Finance Tracker
        </div>

        <button
          className="navbar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
