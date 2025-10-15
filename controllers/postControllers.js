

const Post = require("../models/postModel")

// Add Post
const addPost = async (req, res,next) => {
  const { title, content, author, mobile } = req.body

  if (!title || !content || !author || !mobile) {
    const error=new Error("All fields are required")
    error.statusCode=400 //client side problem
    return next(error)
  }

  try {
    const newPost = new Post({ title, content, author, mobile })
    const savedPost = await newPost.save()
    res.status(200).json({ message: "Post added successfully", data: savedPost })
  } catch (error) {
   next(error)
  }
}

// Get all posts
const getPosts = async (req, res,next) => {
  try {
    const posts = await Post.find()
    res.status(200).json({ message: "success", data: posts })
  } catch (error) {
    next(error)
  }
};

// Get one post
const getOneData = async (req, res,next) => {
  try {
    const { id } = req.params;
    const oneData = await Post.findById(id)

    if (!oneData) {
      const error=new Error("Post not found")
      error.statusCode=404
      return next(error)
    }

    return res.status(200).json({
         message: "success",
         data: oneData,
    });
  } catch (error) {
    next(error)
  }
};


// Update post
const updatePost = async (req, res,next) => {
  const { id } = req.params;
  const { title, content, author, mobile } = req.body;

  try {
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, author, mobile },
      { new: true }
    )

    if (!updatedPost) {
      const error=new Error("Post not found or update failed")
      error.statusCode=400
      return next(error)
    }
    res.status(200).json({ message: "Post updated successfully", data: updatedPost })
  } catch (error) {
   next(error)
  }
};

// Delete post
const deletePost = async (req, res,next) => {
  const { id } = req.params;

  try {
    const deletedPost = await Post.findByIdAndDelete(id)
    if (!deletedPost) {
      const error=new Error("post not found")
      error.statusCode=404
      return next(error)
    }
    res.status(200).json({ message: "Post deleted successfully" })
  } catch (error) {
   next(error)
  }
};

module.exports = { addPost, getPosts, getOneData, updatePost, deletePost }
