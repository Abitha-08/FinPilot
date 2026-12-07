
const db = require("../config/db");

// Add expense
const addExpense = (req, res) => {
  try {
    const { name, amount, category, date, time, payment_mode } = req.body;

    if (!name || amount === undefined || !date || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Valid name, amount and date are required"
      });
    }

    const result = db.prepare(`
      INSERT INTO expenses
      (user_id, name, amount, category, date, time, payment_mode)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.user.userId,
      name.trim(),
      Number(amount),
      category || null,
      date,
      time || null,
      payment_mode || null
    );

    res.status(201).json({
      message: "Expense added successfully!",
      expenseId: Number(result.lastInsertRowid)
    });

  } catch (error) {
    console.error("Add expense error:", error);
    res.status(500).json({ message: "Failed to add expense" });
  }
};

// Get all expenses
const getExpenses = (req, res) => {
  try {
    const expenses = db.prepare(`
      SELECT * FROM expenses
      WHERE user_id = ?
      ORDER BY date DESC, id DESC
    `).all(req.user.userId);

    res.json(expenses);

  } catch (error) {
    console.error("Get expenses error:", error);
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};

// Update expense
const updateExpense = (req, res) => {
  try {
    const { name, amount, category, date, time, payment_mode } = req.body;

    if (!name || amount === undefined || !date || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Valid name, amount and date are required"
      });
    }

    const result = db.prepare(`
      UPDATE expenses
      SET name = ?, amount = ?, category = ?, date = ?,
          time = ?, payment_mode = ?
      WHERE id = ? AND user_id = ?
    `).run(
      name.trim(),
      Number(amount),
      category || null,
      date,
      time || null,
      payment_mode || null,
      req.params.id,
      req.user.userId
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense updated successfully!" });

  } catch (error) {
    console.error("Update expense error:", error);
    res.status(500).json({ message: "Failed to update expense" });
  }
};

// Delete expense
const deleteExpense = (req, res) => {
  try {
    const result = db.prepare(`
      DELETE FROM expenses
      WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.user.userId);

    if (result.changes === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted successfully!" });

  } catch (error) {
    console.error("Delete expense error:", error);
    res.status(500).json({ message: "Failed to delete expense" });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense
};
