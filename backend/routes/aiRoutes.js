import express from "express";
import { medflowChat } from "../controllers/aiChatController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/chat", auth, medflowChat);

export default router;
