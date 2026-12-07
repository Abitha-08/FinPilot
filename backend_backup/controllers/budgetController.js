
const db = require("../config/db");

// Create budget
const addBudget = (req, res) => {
  try {
    const { category, amount, month, year } = req.body;

    if (
      !category ||
      amount === undefined ||
      Number(amount) <= 0 ||
      !Number.isInteger(Number(month)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      !Number.isInteger(Number(year)) ||
      Number(year) < 2000
    ) {
      return res.status(400).json({
        message: "Valid category, amount, month and year are required"
      });
    }

    const result = db.prepare(`
      INSERT INTO budgets (user_id, category, amount, month, year)
      VALUES (?, ?, ?, ?, ?)
    `).run(
      req.user.userId,
      category.trim(),
      Number(amount),
      Number(month),
      Number(year)
    );

    res.status(201).json({
      message: "Budget created successfully!",
      budgetId: Number(result.lastInsertRowid)
    });

  } catch (error) {
    if (error.code === "ERR_SQLITE_ERROR") {
      return res.status(409).json({
        message: "A budget for this category and month already exists"
      });
    }

    console.error("Add budget error:", error);
    res.status(500).json({ message: "Failed to create budget" });
  }
};

// Get budgets with spending details
const getBudgets = (req, res) => {
  try {
    const budgets = db.prepare(`
      SELECT
        b.id,
        b.category,
        b.amount AS budgetAmount,
        b.month,
        b.year,
        COALESCE(SUM(e.amount), 0) AS spentAmount,
        b.amount - COALESCE(SUM(e.amount), 0) AS remainingAmount
      FROM budgets b
      LEFT JOIN expenses e
        ON e.user_id = b.user_id
        AND LOWER(e.category) = LOWER(b.category)
        AND CAST(strftime('%m', e.date) AS INTEGER) = b.month
        AND CAST(strftime('%Y', e.date) AS INTEGER) = b.year
      WHERE b.user_id = ?
      GROUP BY b.id
      ORDER BY b.year DESC, b.month DESC
    `).all(req.user.userId);

    res.json({
      message: "Budgets fetched successfully!",
      budgets
    });

  } catch (error) {
    console.error("Get budgets error:", error);
    res.status(500).json({ message: "Failed to fetch budgets" });
  }
};

// Update budget
const updateBudget = (req, res) => {
  try {
    const { category, amount, month, year } = req.body;

    if (
      !category ||
      amount === undefined ||
      Number(amount) <= 0 ||
      !Number.isInteger(Number(month)) ||
      Number(month) < 1 ||
      Number(month) > 12 ||
      !Number.isInteger(Number(year)) ||
      Number(year) < 2000
    ) {
      return res.status(400).json({
        message: "Valid category, amount, month and year are required"
      });
    }

    const result = db.prepare(`
      UPDATE budgets
      SET category = ?, amount = ?, month = ?, year = ?
      WHERE id = ? AND user_id = ?
    `).run(
      category.trim(),
      Number(amount),
      Number(month),
      Number(year),
      req.params.id,
      req.user.userId
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({ message: "Budget updated successfully!" });

  } catch (error) {
    console.error("Update budget error:", error);
    res.status(500).json({ message: "Failed to update budget" });
  }
};

// Delete budget
const deleteBudget = (req, res) => {
  try {
    const result = db.prepare(`
      DELETE FROM budgets
      WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.user.userId);

    if (result.changes === 0) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.json({ message: "Budget deleted successfully!" });

  } catch (error) {
    console.error("Delete budget error:", error);
    res.status(500).json({ message: "Failed to delete budget" });
  }
};

module.exports = {
  addBudget,
  getBudgets,
  updateBudget,
  deleteBudget
};
