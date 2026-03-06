import express from "express";
import { getAdminAnalytics } from "../controllers/adminController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/analytics", auth, getAdminAnalytics);

export default router;