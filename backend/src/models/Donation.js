import mongoose from "mongoose";

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
  phone: { type: String }, // phone used for mpesa
  amount: { type: Number, required: true },
  status: { type: String, enum: ["pending","success","failed"], default: "pending" },
  mpesaResponse: { type: Object }
}, { timestamps: true });

export default mongoose.model("Donation", donationSchema);
