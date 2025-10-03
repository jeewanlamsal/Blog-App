const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  text: { type: String, maxlength: 3000 },//for post content
  media: [
    {
      url: String,
      type: { type: String, enum: ["image", "video"] }
    }
  ],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  comments: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      text: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    }
  ],
  sharedFrom: { type: mongoose.Schema.Types.ObjectId, ref: "Post", default: null }, // 👈 reference original post
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Post", postSchema);
