const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ✅ Get all posts (feed)
router.get("/", auth, async (req, res) => {
  try {
    // Fetch posts, include author info, newest first
    const query = req.query.author ? { author: req.query.author } : {};
    const posts = await Post.find(query)
      .populate("author", "username") // only return username from User model
      .sort({ createdAt: -1 });
 //ts all posts, or posts by a specific author if ?author=id is passed.
//opulate("author", "username") → replaces author ObjectId with the user’s username.
//sorted by newest first

    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Like a post
router.post("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    // Correct check for existing like
    if (post.likes.some(userId => userId.toString() === req.user.toString())) {
        //check is the post is already liked or not 
      return res.status(400).json({ error: "You already liked this post" });
    }

    post.likes.push(req.user);
    await post.save();

    res.json({ message: "Post liked", likesCount: post.likes.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Unlike a post
router.post("/:id/unlike", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    // Check if user has liked before
   if (!post.likes.some(userId => userId.toString() === req.user.toString())) {
  return res.status(400).json({ error: "You have not liked this post" });
}

post.likes = post.likes.filter(
  userId => userId.toString() !== req.user.toString()
);

    await post.save();

    res.json({ message: "Post unliked", likesCount: post.likes.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

  // Add a comment
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comment = {
      user: req.user,
      text: req.body.text
    };

    post.comments.push(comment);
    await post.save();

    res.json({ message: 'Comment added', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a comment
router.delete('/:postId/comment/:commentId', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comment = post.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ error: 'Comment not found' });

    if (comment.user.toString() !== req.user) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    comment.deleteOne();
    await post.save();

    res.json({ message: 'Comment deleted', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch comments
router.get('/:id/comments', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('comments.user', 'username');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    res.json(post.comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit a comment
router.put('/:postId/comment/:commentId', auth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Text is required" });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const comment = post.comments.id(req.params.commentId);
    if (!comment) return res.status(404).json({ error: "Comment not found" });

    if (comment.user.toString() !== req.user) {
      return res.status(403).json({ error: "Not authorized" });
    }

    comment.text = text; // update text
    await post.save();

    res.json({ message: "Comment updated", comment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Share a post
router.post("/:id/share", auth, async (req, res) => {
  try {
    const originalPost = await Post.findById(req.params.id);
    if (!originalPost) return res.status(404).json({ error: "Post not found" });

    const { text } = req.body || {}; // optional comment

    const sharedPost = new Post({
      author: req.user._id || req.user,  // ensure it's ObjectId
      text: text || "",
      media: originalPost.media || [],  // ensure it's an array
      sharedFrom: originalPost._id
    });

    await sharedPost.save();
    res.status(201).json({ message: "Post shared successfully", post: sharedPost });
  } catch (err) {
    console.error("Share error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ✅ Create a post
router.post("/", auth, upload.array("media"), async (req, res) => {
  try {
    const mediaFiles = [];

    // If using Cloudinary for uploaded files
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload_stream(
          { folder: "posts" },
          (error, result) => {
            if (error) throw error;
            mediaFiles.push({ url: result.secure_url, type: "image" }); // adjust type as needed
          }
        );
      }
    }

    const newPost = new Post({
      author: req.user,
      text: req.body.text,
      media: mediaFiles,
    });

    await newPost.save();
    res.status(201).json({ message: "Post created", post: newPost });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});



module.exports = router;
