const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

// GET /posts -> retrieve all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /posts/:postId -> retrieve a single post by MongoDB _id
router.get("/:postId", async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

// POST /posts -> create a new post in MongoDB
router.post("/", async (req, res) => {
  try {
    const title = req.body.title || req.body.name;
    const name = req.body.name || req.body.title;
    const content = req.body.content;

    if (!title || !content) {
      return res.status(400).json({ error: "Title/name and content are required" });
    }

    const newPost = await Post.create({ title, name, content });
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;