const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  telegramId: String,
  name: String,
  balance: { type: Number, default: 0 },
  subscribed: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", UserSchema);