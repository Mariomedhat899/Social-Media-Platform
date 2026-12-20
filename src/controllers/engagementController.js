const Like = require("../models/like");
const Follow = require("../models/follow");
const User = require("../models/user");

// POST /api/likes/post/:postId - like a post (toggle)
exports.likePost = async (req, res) => {
  try {
    const userId = req.body.userId || req.user?.id;
    if (!userId) return res.status(400).json({ success: false, message: "userId required" });

    const existing = await Like.findOne({ post: req.params.postId, user: userId });
    if (existing) {
      await Like.deleteOne({ _id: existing._id });
      return res.json({ success: true, liked: false, message: "Unliked" });
    }
    await Like.create({ post: req.params.postId, user: userId });
    res.json({ success: true, liked: true, message: "Liked" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/likes/post/:postId - get like count and whether current user liked
exports.getPostLikes = async (req, res) => {
  try {
    const count = await Like.countDocuments({ post: req.params.postId });
    res.json({ success: true, data: { count } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/follow/:userId - follow a user (toggle)
exports.followUser = async (req, res) => {
  try {
    const followerId = req.body.userId || req.user?.id;
    const followeeId = req.params.userId;
    if (!followerId) return res.status(400).json({ success: false, message: "userId required" });
    if (followerId === followeeId) return res.status(400).json({ success: false, message: "Cannot follow yourself" });

    const existing = await Follow.findOne({ follower: followerId, followee: followeeId });
    if (existing) {
      await Follow.deleteOne({ _id: existing._id });
      return res.json({ success: true, following: false, message: "Unfollowed" });
    }
    await Follow.create({ follower: followerId, followee: followeeId });
    res.json({ success: true, following: true, message: "Following" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/followers/:userId - list followers
exports.getFollowers = async (req, res) => {
  try {
    const followers = await Follow.find({ followee: req.params.userId })
      .populate("follower", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: followers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/following/:userId - list following
exports.getFollowing = async (req, res) => {
  try {
    const following = await Follow.find({ follower: req.params.userId })
      .populate("followee", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: following });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
