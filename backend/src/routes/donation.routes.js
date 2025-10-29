import express from "express";
import { initiateDonation, mpesaCallback } from "../controllers/donation.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/stkpush", protect, initiateDonation);
router.post("/callback", mpesaCallback); // Daraja callback endpoint

export default router;
