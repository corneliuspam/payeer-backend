const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  reward: { type: Number, default: 1000 },
  approved: { type: Boolean, default: false }
});

module.exports = mongoose.model("Task", TaskSchema);