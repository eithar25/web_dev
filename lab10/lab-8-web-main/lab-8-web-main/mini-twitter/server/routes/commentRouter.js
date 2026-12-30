const express = require("express");
const Post = require("../models/Post");
const Comment = require("../models/Comment");

// mergeParams: true allows this router to access :postId from the parent route
const router = express.Router({ mergeParams: true });

// GET /posts/:postId/comments -> get all comments for a specific post
router.get("/", async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const comments = await Comment.find({ postId: post._id }).sort({ createdAt: 1 });
    res.send(comments);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

// POST /posts/:postId/comments -> create a new comment on a specific post
router.post("/", async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const commentText = req.body.comment || req.body.text || req.body.content;
    if (!commentText) {
      return res.status(400).json({ error: "comment is required" });
    }

    const newComment = await Comment.create({
      postId: post._id,
      comment: commentText,
    });

    res.status(201).send(newComment);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID or request" });
  }
});

module.exports = router;