import { Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";

// GET PROFILE
export const getProfile = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);

  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE USERNAME
export const updateUsername = async (req: any, res: Response) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        message: "Username is required",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { username },
      { new: true }
    ).select("-password");

    res.json({
      message: "Username updated successfully",
      user: updatedUser,
    });

  } catch (error: any) {
    console.log("ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE PASSWORD
export const updatePassword = async (req: any, res: Response) => {
  try {
    const { oldPassword, password } = req.body;

    if (!oldPassword || !password) {
      return res.status(400).json({
        message: "Old password and new password are required",
      });
    }

    // FIND USER
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // CHECK OLD PASSWORD
    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Old password is incorrect",
      });
    }

    // HASH NEW PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // SAVE NEW PASSWORD
    user.password = hashedPassword;

    await user.save();

    res.json({
      message: "Password updated successfully",
    });

  } catch (error: any) {
    console.log("ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};