
const db = require("../config/db");

// Create a savings goal
const addSavingsGoal = (req, res) => {
  try {
    const { name, target_amount } = req.body;

    if (
      !name ||
      target_amount === undefined ||
      !Number.isFinite(Number(target_amount)) ||
      Number(target_amount) <= 0
    ) {
      return res.status(400).json({
        message: "Valid goal name and target amount are required"
      });
    }

    const result = db.prepare(`
      INSERT INTO savings_goals (user_id, name, target_amount)
      VALUES (?, ?, ?)
    `).run(
      req.user.userId,
      name.trim(),
      Number(target_amount)
    );

    res.status(201).json({
      message: "Savings goal created successfully!",
      goalId: Number(result.lastInsertRowid)
    });
  } catch (error) {
    console.error("Add savings goal error:", error);
    res.status(500).json({
      message: "Failed to create savings goal"
    });
  }
};

// Get savings goals and progress
const getSavingsGoals = (req, res) => {
  try {
    const userId = req.user.userId;

    const totals = db.prepare(`
      SELECT
        (SELECT COALESCE(SUM(amount), 0)
         FROM incomes WHERE user_id = ?) AS totalIncome,
        (SELECT COALESCE(SUM(amount), 0)
         FROM expenses WHERE user_id = ?) AS totalExpenses
    `).get(userId, userId);

    const currentSavings = Math.max(
      0,
      totals.totalIncome - totals.totalExpenses
    );

    const goals = db.prepare(`
      SELECT id, name, target_amount, created_at
      FROM savings_goals
      WHERE user_id = ?
      ORDER BY id DESC
    `).all(userId);

    const goalsWithProgress = goals.map((goal) => ({
      ...goal,
      currentSavings,
      progressPercentage: Math.min(
        100,
        Number(((currentSavings / goal.target_amount) * 100).toFixed(2))
      ),
      remainingAmount: Math.max(
        0,
        goal.target_amount - currentSavings
      )
    }));

    res.json({
      message: "Savings goals fetched successfully!",
      goals: goalsWithProgress
    });
  } catch (error) {
    console.error("Get savings goals error:", error);
    res.status(500).json({
      message: "Failed to fetch savings goals"
    });
  }
};

// Update a savings goal
const updateSavingsGoal = (req, res) => {
  try {
    const { name, target_amount } = req.body;

    if (
      !name ||
      target_amount === undefined ||
      !Number.isFinite(Number(target_amount)) ||
      Number(target_amount) <= 0
    ) {
      return res.status(400).json({
        message: "Valid goal name and target amount are required"
      });
    }

    const result = db.prepare(`
      UPDATE savings_goals
      SET name = ?, target_amount = ?
      WHERE id = ? AND user_id = ?
    `).run(
      name.trim(),
      Number(target_amount),
      req.params.id,
      req.user.userId
    );

    if (result.changes === 0) {
      return res.status(404).json({
        message: "Savings goal not found"
      });
    }

    res.json({
      message: "Savings goal updated successfully!"
    });
  } catch (error) {
    console.error("Update savings goal error:", error);
    res.status(500).json({
      message: "Failed to update savings goal"
    });
  }
};

// Delete a savings goal
const deleteSavingsGoal = (req, res) => {
  try {
    const result = db.prepare(`
      DELETE FROM savings_goals
      WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.user.userId);

    if (result.changes === 0) {
      return res.status(404).json({
        message: "Savings goal not found"
      });
    }

    res.json({
      message: "Savings goal deleted successfully!"
    });
  } catch (error) {
    console.error("Delete savings goal error:", error);
    res.status(500).json({
      message: "Failed to delete savings goal"
    });
  }
};

module.exports = {
  addSavingsGoal,
  getSavingsGoals,
  updateSavingsGoal,
  deleteSavingsGoal
};
