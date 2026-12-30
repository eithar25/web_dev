const express = require("express");
const cors = require("cors");
const postRouter = require("./routes/postRouter");
const commentRouter = require("./routes/commentRouter");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/posts", postRouter);
app.use("/posts/:postId/comments", commentRouter);

module.exports = app;