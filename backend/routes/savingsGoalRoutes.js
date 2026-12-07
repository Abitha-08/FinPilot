
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  addSavingsGoal,
  getSavingsGoals,
  updateSavingsGoal,
  deleteSavingsGoal
} = require("../controllers/savingsGoalController");

router.post("/", verifyToken, addSavingsGoal);
router.get("/", verifyToken, getSavingsGoals);
router.put("/:id", verifyToken, updateSavingsGoal);
router.delete("/:id", verifyToken, deleteSavingsGoal);

module.exports = router;
