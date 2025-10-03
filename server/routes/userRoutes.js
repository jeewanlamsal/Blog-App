const express = require("express");
const User = require("../models/User");
const Post = require("../models/Post");

const router = express.Router();

// GET /api/users/:id → Get user info + their posts
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password"); 
    //.select("-password") → tells Mongoose to exclude the password field from the result (for security reasons).
    if (!user) return res.status(404).json({ error: "User not found" });

    const posts = await Post.find({ author: req.params.id }).sort({ createdAt: -1 });

    res.json({ user, posts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
