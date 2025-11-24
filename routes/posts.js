const express = require("express");
const {
  getPost,
  getPosts,
  createPost,
  deletePost,
  updatePost,
  getUserPosts,
} = require("../controller/postController");
const validateToken = require("../middleware/validateToken");

const router = express.Router();

//GET POSTS
router.get("/", getPosts);

//GET USER POSTS
router.get("/user/:userId", getUserPosts);

//GET POST
router.get("/:id", getPost);

//POST POST
router.post("/", validateToken, createPost);

//DELETE POST
router.delete("/:id", validateToken, deletePost);

//UPDATE POST
router.patch("/:id", validateToken, updatePost);

module.exports = router;
