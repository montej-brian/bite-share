import express from "express";
import { createPost, listPosts, getPost } from "../controllers/posts.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", listPosts);
router.post("/", protect, createPost);
router.get("/:id", getPost);

export default router;
