import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  amountNeeded: { type: Number, default: 0 },
  amountRaised: { type: Number, default: 0 },
  status: { type: String, enum: ["open","fulfilled","closed"], default: "open" }
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
