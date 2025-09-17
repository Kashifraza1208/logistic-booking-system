import express from "express";

import {
  cancelBooking,
  createBooking,
  findAvailableVehicles,
  getAllBookings,
} from "../controllers/bookingController";

const router = express.Router();

router.get("/vehicles/available", findAvailableVehicles);
router.post("/booking", createBooking);
router.get("/booking", getAllBookings);
router.delete("/booking/:id", cancelBooking);

export default router;
