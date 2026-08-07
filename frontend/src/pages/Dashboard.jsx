import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./Dashboard.css";

function Dashboard() {
  const {
    balance,
    totalExpense,
    expenses,
  } = useContext(FinanceContext);

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <Sidebar />

        <div className="content">
          <h1>FinPilot Dashboard</h1>

          <div className="cards">
            <div className="card">
              <h3>Available Balance</h3>
              <p>₹{balance}</p>
            </div>

            <div className="card">
              <h3>Total Expense</h3>
              <p>₹{totalExpense}</p>
            </div>

            <div className="card">
              <h3>Savings</h3>
              <p>₹{balance}</p>
            </div>
          </div>

          <div className="transactions">
            <h2>Recent Transactions</h2>

            {expenses.length === 0 ? (
              <p>No expenses added yet.</p>
            ) : (
              expenses.map((item, index) => (
                <div
                  className="transaction-card"
                  key={index}
                >
                  <h3>{item.name}</h3>
                  <p>₹{item.amount}</p>
                  <small>Category: {item.category || "Others"}</small>
                </div>
              ))
            )}
          </div>

        
          

        </div>
      </div>
    </>
  );
}

export default Dashboard;