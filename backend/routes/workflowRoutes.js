import express from "express";
import { createWorkflow } from "../controllers/workflowController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createWorkflow);

export default router;