const express = require("express");
const router = express.Router();
const { getPostComments, addComment, deleteComment } = require("../controllers/commentController");

router.get("/post/:postId", getPostComments);
router.post("/post/:postId", addComment);
router.delete("/:id", deleteComment);

module.exports = router;
