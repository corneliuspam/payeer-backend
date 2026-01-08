const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const User = require("../models/User");

// CREATE TASK
router.post("/task", async (req, res) => {
  const task = await Task.create({
    title: req.body.title
  });
  res.json(task);
});

// APPROVE TASK
router.post("/approve-task", async (req, res) => {
  const { taskId, telegramId } = req.body;

  await Task.findByIdAndUpdate(taskId, { approved: true });
  await User.findOneAndUpdate(
    { telegramId },
    { $inc: { balance: 1000 } }
  );

  res.json({ success: true });
});

module.exports = router;