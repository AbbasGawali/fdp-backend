import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} from "../controllers/record.controller.js";

import { authMiddleware, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, authorize("admin"), createRecord);
router.get("/", authMiddleware, authorize("admin", "analyst"), getRecords);
router.patch("/:id", authMiddleware, authorize("admin"), updateRecord);
router.delete("/:id", authMiddleware, authorize("admin"), deleteRecord);

export default router;