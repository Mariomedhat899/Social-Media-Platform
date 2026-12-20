const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const userRoutes = require("./routes/users");
const postRouter = require("./routes/posts");
const commentRoutes = require("./routes/commentRoutes");
const engagementRoutes = require("./routes/engagementRoutes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan("dev"));

app.use("/api/users", userRoutes);
app.use("/api/posts", postRouter);
app.use("/api/comments", commentRoutes);
app.use("/api/likes", engagementRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Server error",
  });
});

module.exports = app;
