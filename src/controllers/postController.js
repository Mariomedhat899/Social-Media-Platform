const express = require("express");
const PostService = require("../services/postService");

exports.listPosts = async (req, res) => {
    try {
        const posts = await PostService.listPosts();
        res.json({ success: true, data: posts });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.createPost = async (req, res) => {
    try {
        const post = await PostService.createPost(req.body);
        res.status(201).json({ success: true, data: post });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
exports.getPost = async (req, res) => {
try {
    const post = await PostService.getPost(req.params.id);
    if(!post){
        return res.status(404).json({success: false, message: "Post not found"});
    }
    res.json({success: true, data: post});
} catch (err) {
    res.status(500).json({success: false, message: err.message});
}
};

exports.deletePost = async (req, res) => {
    try {
        await PostService.deletePost(req.params.id);
        res.json({ success: true, message: "Post deleted" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
