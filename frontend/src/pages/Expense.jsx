
import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./Expense.css";

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function Expense() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(getToday);
  const [time, setTime] = useState(getCurrentTime);
  const [paymentMode, setPaymentMode] = useState("UPI");

  const {
    expenses,
    addExpense,
    deleteExpense,
    totalExpense,
  } = useContext(FinanceContext);

  function handleAddExpense(e) {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid expense name and amount.");
      return;
    }

    addExpense({
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
      category,
      date,
      time,
      paymentMode,
    });

    setName("");
    setAmount("");
    setCategory("Food");
    setDate(getToday());
    setTime(getCurrentTime());
    setPaymentMode("UPI");

    alert("Expense added successfully!");
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="expense-page">
      <div className="expense-header">
        <div>
          <p className="expense-eyebrow">FINANCIAL MANAGEMENT</p>
          <h1>Expense Management</h1>
          <p>Track and manage your daily spending.</p>
        </div>

        <div className="expense-total-card">
          <span>Total Recorded Expenses</span>
          <h2>{formatCurrency(totalExpense)}</h2>
        </div>
      </div>

      <div className="expense-layout">
        <section className="expense-form-card">
          <h2>Add New Expense</h2>
          <p className="expense-description">
            Enter your transaction details below.
          </p>

          <form onSubmit={handleAddExpense}>
            <div className="expense-field">
              <label>Expense Name</label>
              <input
                type="text"
                placeholder="Example: Grocery shopping"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="expense-field">
              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="expense-field">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Medical</option>
                <option>Education</option>
                <option>Entertainment</option>
                <option>Investment</option>
                <option>Others</option>
              </select>
            </div>

            <div className="expense-two-columns">
              <div className="expense-field">
                <label>Date</label>
                <input
                  type="date"
                  value={date}
                  max={getToday()}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="expense-field">
                <label>Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="expense-field">
              <label>Payment Method</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
              >
                <option>UPI</option>
                <option>Cash</option>
                <option>Debit Card</option>
                <option>Credit Card</option>
                <option>Bank Transfer</option>
                <option>Other</option>
              </select>
            </div>

            <button type="submit" className="add-expense-button">
              + Add Expense
            </button>
          </form>
        </section>

        <section className="expense-history-card">
          <div className="expense-history-heading">
            <div>
              <h2>Recent Transactions</h2>
              <p>Your recorded spending history.</p>
            </div>
            <span>{expenses.length} Transactions</span>
          </div>

          {expenses.length === 0 ? (
            <div className="expense-empty">
              <div>₹</div>
              <h3>No expenses yet</h3>
              <p>Your added expenses will appear here.</p>
            </div>
          ) : (
            <div className="expense-transaction-list">
              {[...expenses].reverse().map((expense, index) => (
                <div
                  className="expense-transaction"
                  key={expense.id || `${expense.name}-${index}`}
                >
                  <div className="expense-transaction-icon">
                    {expense.category === "Food" ? "🍽️" :
                     expense.category === "Travel" ? "🚕" :
                     expense.category === "Shopping" ? "🛍️" :
                     expense.category === "Bills" ? "🧾" :
                     expense.category === "Medical" ? "💊" :
                     expense.category === "Investment" ? "📈" : "💰"}
                  </div>

                  <div className="expense-transaction-details">
                    <h3>{expense.name}</h3>
                    <p>
                      {expense.category} · {expense.paymentMode || "Not specified"}
                    </p>
                    <small>
                      {expense.date || "Earlier transaction"}
                      {expense.time ? ` · ${expense.time}` : ""}
                    </small>
                  </div>

                  <div className="expense-transaction-right">
                    <strong>
                      - {formatCurrency(Number(expense.amount))}
                    </strong>
                    <button
                      type="button"
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Are you sure you want to delete this expense?"
                        );
                        if (confirmed) {
                          deleteExpense(expenses.length - 1 - index);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Expense;
