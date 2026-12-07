
const db = require("../config/db");

// Add income
const addIncome = (req, res) => {
  try {
    const { source, amount, category, date, time, payment_mode } = req.body;

    if (!source || amount === undefined || !date || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Valid source, amount and date are required"
      });
    }

    const result = db.prepare(`
      INSERT INTO incomes
      (user_id, source, amount, category, date, time, payment_mode)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.user.userId,
      source.trim(),
      Number(amount),
      category || null,
      date,
      time || null,
      payment_mode || null
    );

    res.status(201).json({
      message: "Income added successfully!",
      incomeId: Number(result.lastInsertRowid)
    });
  } catch (error) {
    console.error("Add income error:", error);
    res.status(500).json({ message: "Failed to add income" });
  }
};

// Get all income records
const getIncome = (req, res) => {
  try {
    const incomes = db.prepare(`
      SELECT * FROM incomes
      WHERE user_id = ?
      ORDER BY date DESC, id DESC
    `).all(req.user.userId);

    res.json(incomes);
  } catch (error) {
    console.error("Get income error:", error);
    res.status(500).json({ message: "Failed to fetch income" });
  }
};

// Update income
const updateIncome = (req, res) => {
  try {
    const { source, amount, category, date, time, payment_mode } = req.body;

    if (!source || amount === undefined || !date || Number(amount) <= 0) {
      return res.status(400).json({
        message: "Valid source, amount and date are required"
      });
    }

    const result = db.prepare(`
      UPDATE incomes
      SET source = ?, amount = ?, category = ?, date = ?,
          time = ?, payment_mode = ?
      WHERE id = ? AND user_id = ?
    `).run(
      source.trim(),
      Number(amount),
      category || null,
      date,
      time || null,
      payment_mode || null,
      req.params.id,
      req.user.userId
    );

    if (result.changes === 0) {
      return res.status(404).json({ message: "Income not found" });
    }

    res.json({ message: "Income updated successfully!" });
  } catch (error) {
    console.error("Update income error:", error);
    res.status(500).json({ message: "Failed to update income" });
  }
};

// Delete income
const deleteIncome = (req, res) => {
  try {
    const result = db.prepare(`
      DELETE FROM incomes WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.user.userId);

    if (result.changes === 0) {
      return res.status(404).json({ message: "Income not found" });
    }

    res.json({ message: "Income deleted successfully!" });
  } catch (error) {
    console.error("Delete income error:", error);
    res.status(500).json({ message: "Failed to delete income" });
  }
};

module.exports = {
  addIncome,
  getIncome,
  updateIncome,
  deleteIncome
};
