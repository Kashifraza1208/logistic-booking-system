import express from "express";
import { addVehicle } from "../controllers/vehicleController";

const router = express.Router();

router.post("/vehicles", addVehicle);

export default router;
