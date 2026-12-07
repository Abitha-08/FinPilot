
import { useState, useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./Income.css";

function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getCurrentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function Income() {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Pocket Money");
  const [date, setDate] = useState(getToday);
  const [time, setTime] = useState(getCurrentTime);
  const [paymentMode, setPaymentMode] = useState("Bank Transfer");

  const {
    incomes,
    addIncome,
    deleteIncome,
    totalIncome,
  } = useContext(FinanceContext);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  function handleAddIncome(e) {
    e.preventDefault();

    if (!source.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid income details.");
      return;
    }

    addIncome({
      source: source.trim(),
      amount: Number(amount),
      category,
      date,
      time,
      paymentMode,
    });

    setSource("");
    setAmount("");
    setCategory("Pocket Money");
    setDate(getToday());
    setTime(getCurrentTime());
    setPaymentMode("Bank Transfer");

    alert("Income added successfully!");
  }

  return (
    <div className="income-page">
      <div className="income-header">
        <div>
          <p className="income-eyebrow">FINANCIAL MANAGEMENT</p>
          <h1>Income Management</h1>
          <p>Track and manage all your earnings.</p>
        </div>

        <div className="income-total-card">
          <span>Total Recorded Income</span>
          <h2>{formatCurrency(totalIncome)}</h2>
        </div>
      </div>

      <div className="income-layout">
        <section className="income-form-card">
          <h2>Add New Income</h2>
          <p className="income-description">
            Record money received from different sources.
          </p>

          <form onSubmit={handleAddIncome}>
            <div className="income-field">
              <label>Income Description</label>
              <input
                type="text"
                placeholder="Example: Monthly pocket money"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                required
              />
            </div>

            <div className="income-field">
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

            <div className="income-field">
              <label>Income Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Salary</option>
                <option>Pocket Money</option>
                <option>Freelancing</option>
                <option>Business</option>
                <option>Investment Returns</option>
                <option>Gift</option>
                <option>Other Income</option>
              </select>
            </div>

            <div className="income-two-columns">
              <div className="income-field">
                <label>Date</label>
                <input
                  type="date"
                  value={date}
                  max={getToday()}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="income-field">
                <label>Time</label>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="income-field">
              <label>Payment Method</label>
              <select
                value={paymentMode}
                onChange={(e) => setPaymentMode(e.target.value)}
              >
                <option>Bank Transfer</option>
                <option>UPI</option>
                <option>Cash</option>
                <option>Other</option>
              </select>
            </div>

            <button type="submit" className="add-income-button">
              + Add Income
            </button>
          </form>
        </section>

        <section className="income-history-card">
          <div className="income-history-heading">
            <div>
              <h2>Income History</h2>
              <p>Your recorded earnings.</p>
            </div>
            <span>{incomes.length} Transactions</span>
          </div>

          {incomes.length === 0 ? (
            <div className="income-empty">
              <div>₹</div>
              <h3>No income records yet</h3>
              <p>Your added income will appear here.</p>
            </div>
          ) : (
            <div className="income-transaction-list">
              {[...incomes].reverse().map((income) => (
                <div className="income-transaction" key={income.id}>
                  <div className="income-transaction-icon">↗</div>

                  <div className="income-transaction-details">
                    <h3>{income.source}</h3>
                    <p>
                      {income.category} · {income.paymentMode}
                    </p>
                    <small>
                      {income.date || "Earlier transaction"}
                      {income.time ? ` · ${income.time}` : ""}
                    </small>
                  </div>

                  <div className="income-transaction-right">
                    <strong>+ {formatCurrency(Number(income.amount))}</strong>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm("Delete this income record?")) {
                          deleteIncome(income.id);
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

export default Income;
