const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/authMiddleware");

router.get("/", protect, authorize("admin"), async (req, res) => {
  res.status(200).json({ success: true, message: "Users fetched (stub)" });
});

module.exports = router;
