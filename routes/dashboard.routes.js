import express from "express";
import { getSummary, categorySummary } from "../controllers/record.controller.js";
import { authMiddleware, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/summary", authMiddleware, authorize("admin", "analyst"), getSummary);
router.get("/category", authMiddleware, authorize("admin", "analyst"), categorySummary);

export default router;