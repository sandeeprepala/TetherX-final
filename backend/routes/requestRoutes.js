import express from "express";
import { createRequest, approveStage, getRequestStatus, getRequestsForUser } from "../controllers/requestController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createRequest);
router.put("/approve", auth, approveStage);
router.get("/status/:id", auth, getRequestStatus);
router.get("/user/:id", auth, getRequestsForUser);

export default router;