import express from "express";
import {
  createBooking,
  getMyBookings,
    getAllBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

// ✅ POST booking
router.post("/", createBooking);

// ✅ GET user bookings
router.get("/my", getMyBookings);
router.get("/all", getAllBookings);

export default router;