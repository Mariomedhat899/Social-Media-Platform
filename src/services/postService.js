const mongoose = require("mongoose");
const Post = require("../models/post");

exports.listPosts = async () => {
    return await Post.find().populate("userId", "name email");
};

exports.createPost = async (data) => {
    const post = new Post(data);
    return await post.save();
};

exports.getPost = async (id) => {
    return await Post.findById(id).populate("userId", "name email");
};

exports.deletePost = async (id) => {
    return await Post.findByIdAndDelete(id);
};
