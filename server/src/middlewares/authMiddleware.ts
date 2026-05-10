import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface AuthRequest extends Request {
  user?: any;
}

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    // GET TOKEN
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        message: "Access denied. No token provided.",
      });
      return;
    }

    // EXTRACT TOKEN
    const token = authHeader.split(" ")[1];

    // CHECK JWT SECRET
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      res.status(500).json({
        message: "JWT_SECRET missing",
      });
      return;
    }

    // VERIFY TOKEN
    const decoded = jwt.verify(token, jwtSecret) as {
      id: string;
      role: string;
    };

    // SAVE USER DATA
    req.user = decoded;

    next();

  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};