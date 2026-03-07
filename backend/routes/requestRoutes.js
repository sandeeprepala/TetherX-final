import express from "express";
import { createRequest, approveStage, getRequestStatus, getRequestsForUser, getTemplates } from "../controllers/requestController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/templates", auth, getTemplates);
router.post("/", auth, createRequest);
router.put("/approve", auth, approveStage);
router.get("/status/:id", auth, getRequestStatus);
router.get("/user/:id", auth, getRequestsForUser);

export default router;