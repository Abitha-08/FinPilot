
const db = require("../config/db");

const getDashboard = (req, res) => {
  try {
    const userId = req.user.userId;

    // Calculate total income
    const incomeResult = db.prepare(`
      SELECT COALESCE(SUM(amount), 0) AS totalIncome
      FROM incomes
      WHERE user_id = ?
    `).get(userId);

    // Calculate total expenses
    const expenseResult = db.prepare(`
      SELECT COALESCE(SUM(amount), 0) AS totalExpenses
      FROM expenses
      WHERE user_id = ?
    `).get(userId);

    const totalIncome = incomeResult.totalIncome;
    const totalExpenses = expenseResult.totalExpenses;

    // Calculate balance and savings
    const availableBalance = totalIncome - totalExpenses;
    const totalSavings = totalIncome - totalExpenses;

    res.json({
      message: "Dashboard data fetched successfully!",
      summary: {
        totalIncome,
        totalExpenses,
        availableBalance,
        totalSavings
      }
    });

  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      message: "Failed to fetch dashboard data"
    });
  }
};

module.exports = { getDashboard };
