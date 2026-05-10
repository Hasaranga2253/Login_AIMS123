import { Router } from "express";
import { verifyToken } from "../middlewares/authMiddleware";
import { isAdmin } from "../middlewares/adminMiddleware";
import User from "../models/User";
import bcrypt from "bcryptjs";

const router = Router();


// GET ALL USERS (ADMIN ONLY)
router.get("/users", verifyToken, isAdmin, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});


// ADD NEW USER (ADMIN ONLY)
router.post("/users", verifyToken, isAdmin, async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User exists" });

    const hashed = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashed,
      role: role || "user",
    });

    await newUser.save();

    res.json({ message: "User created successfully" });

  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});


// DELETE USER
router.delete("/users/:id", verifyToken, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

export default router;