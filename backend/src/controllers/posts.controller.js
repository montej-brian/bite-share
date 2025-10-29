import Post from "../models/Post.js";

export const listPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate("student", "name email");
    res.json(posts);
  } catch (err) { next(err); }
};

export const createPost = async (req, res, next) => {
  try {
    const { title, description, amountNeeded } = req.body;
    const post = await Post.create({ title, description, amountNeeded, student: req.user.id });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

export const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate("student", "name email");
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (err) { next(err); }
};
