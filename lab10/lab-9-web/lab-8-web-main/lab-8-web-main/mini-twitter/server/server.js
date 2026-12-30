const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const postRouter = require("./routes/postRouter");
const commentRouter = require("./routes/commentRouter");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb+srv://eithardiaaamin_db_user:6OplAmX2hzbWvRvT@cluster0.it8tbqj.mongodb.net/";

// Middleware
app.use(cors());
app.use(express.json());

// Routers
app.use("/posts", postRouter);
app.use("/posts/:postId/comments", commentRouter);

// Connect to MongoDB Atlas first, then start the Express server
const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Successful Connection to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
  }
};

startServer();