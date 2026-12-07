const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

router.get("/test", (req, res) => {
  res.json({
    message: "FinPilot API is working successfully!"
  });
});

router.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "Access granted! Token verified successfully.",
    user: req.user
  });
});

module.exports = router;