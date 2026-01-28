import express from "express";
import {
  register,
  getAllUsers,
  login,
} from "../controllers/user.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/User/Register", register);
router.post("/User/Login", login);

router.get("/User/GetAllUsers", authenticateToken, getAllUsers);

export default router;
