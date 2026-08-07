import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart() {
  const { expenses } = useContext(FinanceContext);

  const categoryTotals = {};

  expenses.forEach((expense) => {
    const category = expense.category || "Others";

    categoryTotals[category] =
      (categoryTotals[category] || 0) + Number(expense.amount);
  });

  const data = {
    labels: Object.keys(categoryTotals),

    datasets: [
      {
        label: "Expenses",
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#36A2EB",
          "#FF6384",
          "#4BC0C0",
          "#FFCE56",
          "#9966FF",
          "#FF9F40",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div
      style={{
        width: "450px",
        margin: "40px auto",
      }}
    >
      <h2>Expense Analysis</h2>

      {expenses.length === 0 ? (
        <p>No data available.</p>
      ) : (
        <Pie data={data} />
      )}
    </div>
  );
}

export default ExpenseChart;