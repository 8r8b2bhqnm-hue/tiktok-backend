const mongoose = require("mongoose");

const HistorySchema = new mongoose.Schema({
  url: String,
  author: String,
  title: String,
  video: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("History", HistorySchema);