import { NextFunction, Request, Response } from "express";
import * as vehicleService from "../services/vehicleService";

export const addVehicle = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, capacityKg, tyres } = req.body;
    if (!name || !capacityKg || !tyres) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const vehicle = await vehicleService.createVehicle({
      name,
      capacityKg,
      tyres,
    });

    res.status(201).json({
      message: "Vehical added",
      success: true,
      vehicle,
    });
  } catch (error) {
    next(error);
  }
};
