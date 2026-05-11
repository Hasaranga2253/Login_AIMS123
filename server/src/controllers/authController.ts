import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

// ================= REGISTER =================
export const register = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    // VALIDATION
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email, and password are required",
      });
    }

    // CHECK EXISTING USER
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // HASH BASE PASSWORD ONLY
    const hashedPassword = await bcrypt.hash(password, 10);

    // CREATE USER
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // JWT SECRET
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        message: "JWT_SECRET is missing",
      });
    }

    // TOKEN
    const token = jwt.sign(
      {
        id: newUser._id,
        role: newUser.role,
      },
      jwtSecret,
      {
        expiresIn: "1d",
      }
    );

    // RESPONSE
    res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });

  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= LOGIN =================
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // VALIDATION
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    // ================= DAILY PASSWORD LOGIC =================

    // TODAY DATE
    const today = new Date();

    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");

    const todayDate = `${yyyy}${mm}${dd}`;

    // REMOVE DATE FROM ENTERED PASSWORD
    const basePassword = password.replace(todayDate, "");

    // COMPARE BASE PASSWORD WITH HASHED PASSWORD
    const isMatch = await bcrypt.compare(
      basePassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid daily password",
      });
    }

    // VERIFY FULL PASSWORD FORMAT
    const expectedPassword = `${basePassword}${todayDate}`;

    if (password !== expectedPassword) {
      return res.status(400).json({
        message: "Today's password format is incorrect",
      });
    }

    // ================= JWT =================

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        message: "JWT_SECRET is missing",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      jwtSecret,
      {
        expiresIn: "1d",
      }
    );

    // RESPONSE
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ================= DAILY PASSWORD HELPER =================
export const getTodayPassword = (basePassword: string) => {
  const today = new Date();

  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  return `${basePassword}${yyyy}${mm}${dd}`;
};