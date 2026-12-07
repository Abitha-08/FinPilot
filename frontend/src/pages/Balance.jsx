
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./Balance.css";

function Balance() {
  const {
    initialBalance,
    balance,
    totalIncome,
    totalExpense,
    incomes,
    expenses,
  } = useContext(FinanceContext);

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  const transactions = [
    ...incomes.map((item) => ({
      ...item,
      title: item.source,
      type: "Income",
      value: Number(item.amount),
    })),
    ...expenses.map((item) => ({
      ...item,
      title: item.name,
      type: "Expense",
      value: Number(item.amount),
    })),
  ].sort((a, b) => {
    const dateA = new Date(`${a.date || "2000-01-01"}T${a.time || "00:00"}`);
    const dateB = new Date(`${b.date || "2000-01-01"}T${b.time || "00:00"}`);
    return dateB - dateA;
  });

  return (
    <div className="balance-page">
      <div className="balance-heading">
        <h1>Balance Overview</h1>
        <p>Track your money and understand your financial position.</p>
      </div>

      <div className="balance-main-card">
        <p>Available Balance</p>
        <h2>{formatCurrency(balance)}</h2>
        <span>Your calculated account balance</span>
      </div>

      <div className="balance-summary">
        <div className="balance-summary-card">
          <span>Starting Balance</span>
          <h2>{formatCurrency(initialBalance)}</h2>
        </div>

        <div className="balance-summary-card">
          <span>Total Income</span>
          <h2 className="balance-positive">
            +{formatCurrency(totalIncome)}
          </h2>
        </div>

        <div className="balance-summary-card">
          <span>Total Expenses</span>
          <h2 className="balance-negative">
            -{formatCurrency(totalExpense)}
          </h2>
        </div>
      </div>

      <div className="balance-history">
        <h3>Transaction History</h3>

        {transactions.length === 0 ? (
          <p className="balance-empty">No transactions recorded yet.</p>
        ) : (
          transactions.map((item, index) => (
            <div className="balance-transaction" key={item.id || index}>
              <div className={`balance-transaction-icon ${item.type.toLowerCase()}`}>
                {item.type === "Income" ? "↗" : "↙"}
              </div>

              <div className="balance-transaction-details">
                <strong>{item.title}</strong>
                <span>
                  {item.category} · {item.date || "Earlier transaction"}
                </span>
              </div>

              <strong className={item.type === "Income" ? "balance-positive" : "balance-negative"}>
                {item.type === "Income" ? "+" : "-"}
                {formatCurrency(item.value)}
              </strong>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Balance;
