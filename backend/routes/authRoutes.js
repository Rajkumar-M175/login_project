import express from "express";
import { register, login, logout, getCurrentUser } from "../controllers/authController.js";
import { validateRegister } from "../middleware/validateMiddleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/current-user", authMiddleware, getCurrentUser);

export default router;
