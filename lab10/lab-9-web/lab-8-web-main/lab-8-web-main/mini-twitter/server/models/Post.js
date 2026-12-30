const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    name: { type: String },
    title: { type: String },
    content: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);