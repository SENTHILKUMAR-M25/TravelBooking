import express from "express";
import {
  createBus,
  getBuses,
  getBusById,
} from "../controllers/busController.js";

const router = express.Router();

// ✅ CLEAN REST API
router.post("/", createBus);     // POST /api/bus
router.get("/", getBuses);       // GET /api/bus
router.get("/:id", getBusById);  // GET /api/bus/:id

export default router;