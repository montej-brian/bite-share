import User from "../models/User.js";

export const getUser = async (req, res, next) => {
  try {
    const u = await User.findById(req.params.id).select("-password");
    if (!u) return res.status(404).json({ message: "User not found" });
    res.json(u);
  } catch (err) { next(err); }
};
