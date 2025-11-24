const asyncHandler = require("express-async-handler");
const { validatePost } = require("../validator/postValidator");
const User = require("../models/userModel");
const Post = require("../models/postModel");

//GET POSTS
const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });

  res.status(200).json(posts);
});

//GET USER POSTS
const getUserPosts = asyncHandler(async (req, res) => {
  const userId = req.params.userId;
  if (!userId) {
    return res.status(400).json({ message: "No user selected" });
  }
  const user = await User.findById(userId);

  if (!user) {
    return res.status(404).json({ message: "User does not exist" });
  }

  const posts = await Post.find({ user_id: userId }).sort({ createdAt: -1 });

  return res.status(200).json(posts);
});

//GET POST
const getPost = asyncHandler(async (req, res) => {
  const postId = req.params.id;

  if (!postId) {
    return res.status(400).json({ message: "No post selected" });
  }

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({ message: "Post does not exist" });
  }

  return res.status(200).json(post);
});

//POST POST
const createPost = asyncHandler(async (req, res) => {
  const { error, value } = validatePost.validate(req.body);

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  const { content } = value;

  const user = await User.findById(req.userId);

  if (!user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const post = await Post.create({ user_id: user._id, content });

  return res.status(201).json(post);
});

//DELETE POST
const deletePost = asyncHandler(async (req, res) => {
  const postId = req.params.id;

  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const post = await Post.findOneAndDelete({ _id: postId, user_id: user._id });
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  return res.status(200).json({ message: "Post deleted" });
});

//UPDATE POST
const updatePost = asyncHandler(async (req, res) => {
  const { error, value } = validatePost.validate(req.body, {
    stripUnknown: true,
  });

  if (error) {
    return res
      .status(400)
      .json({ message: "Content must be between 1 and 1000 characters" });
  }

  const { content } = value;
  const postId = req.params.id;

  const user = await User.findById(req.userId);
  if (!user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const post = await Post.findOneAndUpdate(
    { _id: postId, user_id: user._id },
    {
      content,
    },
    {
      new: true,
    }
  );

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  return res.status(200).json(post);
});

module.exports = {
  getPost,
  getPosts,
  createPost,
  updatePost,
  getUserPosts,
  deletePost,
};
