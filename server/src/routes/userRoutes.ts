import { Router } from "express";

import {
  getProfile,
  updateUsername,
  updatePassword,
} from "../controllers/userController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.get("/profile", verifyToken, getProfile);

router.put("/username", verifyToken, updateUsername);

router.put("/password", verifyToken, updatePassword);

export default router;