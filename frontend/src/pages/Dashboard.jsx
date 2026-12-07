
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import ExpenseChart from "../components/ExpenseChart";
import "./Dashboard.css";

function Dashboard() {
  const {
    balance,
    totalExpense,
    totalIncome,
    savings,
    expenses,
    initialBalance,
  } = useContext(FinanceContext);

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const recentExpenses = [...expenses]
    .reverse()
    .slice(0, 5);

  return (
    <div className="dashboard-container">
      <main className="content">

        <div className="dashboard-heading">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's your financial summary.</p>
          </div>
          <span className="dashboard-date">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Summary Cards */}
        <section className="summary-cards">

          <div className="summary-card balance-card">
            <p>Available Balance</p>
            <h2>{formatCurrency(balance)}</h2>
            <span>Starting balance + income - expenses</span>
          </div>

          <div className="summary-card income-card">
            <p>Total Income</p>
            <h2>{formatCurrency(totalIncome)}</h2>
            <span>Your recorded income</span>
          </div>

          <div className="summary-card expense-card">
            <p>Total Expenses</p>
            <h2>{formatCurrency(totalExpense)}</h2>
            <span>Your recorded spending</span>
          </div>

          <div className="summary-card savings-card">
            <p>Net Savings</p>
            <h2>{formatCurrency(savings)}</h2>
            <span>Income - expenses</span>
          </div>

        </section>

        {/* Charts */}
        <section className="dashboard-section">
          <ExpenseChart expenses={expenses} />
        </section>

        {/* Account Summary */}
        <section className="dashboard-panel">
          <h3>Account Summary</h3>

          <div className="account-summary">
            <div>
              <span>Starting Balance</span>
              <strong>{formatCurrency(initialBalance)}</strong>
            </div>

            <div>
              <span>Total Income</span>
              <strong className="positive-amount">
                +{formatCurrency(totalIncome)}
              </strong>
            </div>

            <div>
              <span>Total Expenses</span>
              <strong className="negative-amount">
                -{formatCurrency(totalExpense)}
              </strong>
            </div>

            <div>
              <span>Available Balance</span>
              <strong>{formatCurrency(balance)}</strong>
            </div>
          </div>
        </section>

        {/* Recent Transactions */}
        <section className="dashboard-panel">
          <div className="panel-heading">
            <h3>Recent Transactions</h3>
            <span>Latest 5 expenses</span>
          </div>

          {recentExpenses.length === 0 ? (
            <p className="empty-transactions">
              No transactions yet. Add your first expense!
            </p>
          ) : (
            <div className="recent-transactions">
              {recentExpenses.map((expense, index) => (
                <div
                  className="transaction-row"
                  key={expense.id || index}
                >
                  <div className="transaction-icon">↙</div>

                  <div className="transaction-details">
                    <strong>{expense.name}</strong>
                    <span>
                      {expense.category} •{" "}
                      {expense.date || "Earlier transaction"}
                    </span>
                  </div>

                  <strong className="negative-amount">
                    -{formatCurrency(expense.amount)}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
