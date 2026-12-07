
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";
import "./ExpenseChart.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart() {
  const { expenses } = useContext(FinanceContext);

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  // Generate the last 7 calendar days
  const lastSevenDays = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    const dateKey = `${year}-${month}-${day}`;

    lastSevenDays.push({
      key: dateKey,
      label: date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
    });
  }

  // Calculate daily expense totals
  const dailyTotals = lastSevenDays.map(({ key }) =>
    expenses
      .filter((expense) => expense.date === key)
      .reduce((total, expense) => total + Number(expense.amount), 0)
  );

  const dailyData = {
    labels: lastSevenDays.map((day) => day.label),
    datasets: [
      {
        label: "Daily Expenses",
        data: dailyTotals,
        backgroundColor: "#5B63F6",
        hoverBackgroundColor: "#4249D8",
        borderRadius: 9,
        borderSkipped: false,
        barPercentage: 0.55,
        categoryPercentage: 0.8,
      },
    ],
  };

  const dailyOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => formatCurrency(context.raw),
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: "#778198",
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#edf0f6",
        },
        border: {
          display: false,
          dash: [4, 4],
        },
        ticks: {
          color: "#778198",
          callback: (value) => `₹${value}`,
        },
      },
    },
  };

  // Calculate category-wise expenses
  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category = expense.category || "Others";

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(expense.amount);
  });

  const categoryData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#5965F5",
          "#F5B51B",
          "#21A66B",
          "#A34CE3",
          "#F17C48",
          "#35C9D2",
          "#E66B9B",
          "#8492A6",
          "#8C75E8",
        ],
        borderWidth: 3,
        borderColor: "#ffffff",
        hoverOffset: 8,
      },
    ],
  };

  const categoryOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "67%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#667085",
          usePointStyle: true,
          pointStyle: "circle",
          padding: 15,
          font: {
            size: 11,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ${formatCurrency(context.raw)}`,
        },
      },
    },
  };

  return (
    <div className="expense-analytics">
      <section className="analytics-card daily-chart-card">
        <div className="analytics-heading">
          <div>
            <h3>Daily Expenses</h3>
            <p>Your spending over the last 7 days</p>
          </div>
          <span className="analytics-label">LAST 7 DAYS</span>
        </div>

        <div className="daily-chart">
          <Bar data={dailyData} options={dailyOptions} />
        </div>

        {dailyTotals.every((value) => value === 0) && (
          <p className="chart-empty-note">
            No expenses recorded in the last 7 days.
          </p>
        )}
      </section>

      <section className="analytics-card category-chart-card">
        <div className="analytics-heading">
          <div>
            <h3>Top Spending Categories</h3>
            <p>Understand where your money goes</p>
          </div>
          <span className="analytics-label">ALL TIME</span>
        </div>

        {Object.keys(categoryTotals).length === 0 ? (
          <div className="chart-no-data">
            <span>₹</span>
            <p>No category data available yet.</p>
          </div>
        ) : (
          <div className="category-chart">
            <Doughnut
              data={categoryData}
              options={categoryOptions}
            />
          </div>
        )}
      </section>
    </div>
  );
}

export default ExpenseChart;
