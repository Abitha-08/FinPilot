
const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  addIncome,
  getIncome,
  updateIncome,
  deleteIncome
} = require("../controllers/incomeController");

// Add income
router.post("/", verifyToken, addIncome);

// Get all income
router.get("/", verifyToken, getIncome);

// Update income
router.put("/:id", verifyToken, updateIncome);

// Delete income
router.delete("/:id", verifyToken, deleteIncome);

module.exports = router;
