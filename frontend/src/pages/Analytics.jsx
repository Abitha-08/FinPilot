
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "./Analytics.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function Analytics() {
  const { expenses, incomes, totalExpense, totalIncome } =
    useContext(FinanceContext);

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  // Last 6 months
  const months = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - i);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");

    months.push({
      key: `${year}-${month}`,
      label: date.toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      }),
    });
  }

  const monthlyExpenses = months.map(({ key }) =>
    expenses
      .filter((item) => item.date?.startsWith(key))
      .reduce((sum, item) => sum + Number(item.amount), 0)
  );

  const monthlyIncome = months.map(({ key }) =>
    incomes
      .filter((item) => item.date?.startsWith(key))
      .reduce((sum, item) => sum + Number(item.amount), 0)
  );

  const monthlyChartData = {
    labels: months.map((month) => month.label),
    datasets: [
      {
        label: "Income",
        data: monthlyIncome,
        backgroundColor: "#20b486",
        borderRadius: 6,
      },
      {
        label: "Expenses",
        data: monthlyExpenses,
        backgroundColor: "#5965f5",
        borderRadius: 6,
      },
    ],
  };

  // Category-wise expense breakdown
  const categories = [...new Set(
    expenses.map((item) => item.category || "Others")
  )];

  const categoryTotals = categories.map((category) =>
    expenses
      .filter((item) => (item.category || "Others") === category)
      .reduce((sum, item) => sum + Number(item.amount), 0)
  );

  const categoryChartData = {
    labels: categories,
    datasets: [
      {
        data: categoryTotals,
        backgroundColor: [
          "#5965f5",
          "#f5b51b",
          "#20b486",
          "#a34edb",
          "#ef7373",
          "#36a2c8",
          "#8c9eff",
        ],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  const highestExpense = expenses.length
    ? Math.max(...expenses.map((item) => Number(item.amount)))
    : 0;

  return (
    <div className="analytics-page">
      <div className="analytics-page-heading">
        <div>
          <h1>Financial Analytics</h1>
          <p>Understand your income and spending patterns.</p>
        </div>
        <span>Last 6 Months</span>
      </div>

      <div className="analytics-summary">
        <div className="analytics-summary-card">
          <p>Total Income</p>
          <h2>{formatCurrency(totalIncome)}</h2>
        </div>

        <div className="analytics-summary-card">
          <p>Total Expenses</p>
          <h2>{formatCurrency(totalExpense)}</h2>
        </div>

        <div className="analytics-summary-card">
          <p>Net Savings</p>
          <h2>{formatCurrency(totalIncome - totalExpense)}</h2>
        </div>

        <div className="analytics-summary-card">
          <p>Highest Single Expense</p>
          <h2>{formatCurrency(highestExpense)}</h2>
        </div>
      </div>

      <div className="analytics-charts">
        <div className="analytics-chart-card">
          <h3>Monthly Income vs Expenses</h3>
          <p>Compare your monthly income and spending.</p>
          <div className="analytics-bar-chart">
            <Bar
              data={monthlyChartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: "bottom" },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: (value) => `₹${value}`,
                    },
                  },
                },
              }}
            />
          </div>
        </div>

        <div className="analytics-chart-card">
          <h3>Expense Categories</h3>
          <p>See where your money is being spent.</p>

          {expenses.length === 0 ? (
            <div className="analytics-empty">
              No expense data available yet.
            </div>
          ) : (
            <div className="analytics-doughnut-chart">
              <Doughnut
                data={categoryChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { position: "bottom" },
                  },
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;
