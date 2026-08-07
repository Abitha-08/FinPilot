import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/expense">Expenses</Link>
      <Link to="/balance">Balance</Link>
      <p>Transactions</p>
      <p>Profile</p>
    </aside>
  );
}

export default Sidebar;