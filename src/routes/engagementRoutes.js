const express = require("express");
const router = express.Router();
const {
  likePost, getPostLikes,
  followUser, getFollowers, getFollowing,
} = require("../controllers/engagementController");

// Likes
router.post("/post/:postId", likePost);
router.get("/post/:postId", getPostLikes);

// Follows
router.post("/:userId", followUser);
router.get("/followers/:userId", getFollowers);
router.get("/following/:userId", getFollowing);

module.exports = router;
