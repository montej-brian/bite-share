import express from "express";
import { getUser } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/:id", getUser);
router.get("/", protect, async (req, res) => {
  res.json({ message: "User list - add implementation" });
});

export default router;
