const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/Task");

router.post("/login", async (req, res) => {
  const { telegramId, name } = req.body;

  let user = await User.findOne({ telegramId });
  if (!user) {
    user = await User.create({ telegramId, name });
  }
  res.json(user);
});

router.get("/tasks", async (req, res) => {
  const tasks = await Task.find({ approved: true });
  res.json(tasks);
});

module.exports = router;