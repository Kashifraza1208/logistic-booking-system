import { NextFunction, Request, Response } from "express";
import * as bookingService from "../services/bookingService";

export const findAvailableVehicles = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;

    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "Missing query params" });
    }

    const available = await bookingService.checkAvailablity(
      Number(capacityRequired),
      String(fromPincode),
      String(toPincode),
      new Date(String(startTime))
    );

    res.status(200).json({
      success: true,
      available,
    });
  } catch (error) {
    next(error);
  }
};

export const createBooking = async (req: Request, res: Response) => {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId } =
      req.body;
    if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const booking = await bookingService.createBooking(
      vehicleId,
      fromPincode,
      toPincode,
      new Date(startTime),
      customerId
    );

    if (!booking) return res.status(404).json({ message: "Vehicle not found" });

    res.status(201).json({
      success: true,
      message: "Booking Successfull",
      booking,
    });
  } catch (err: any) {
    if (err.message === "Conflict") {
      return res.status(409).json({ message: "Vehicle became unavailable" });
    }
    res.status(500).json({ message: "Server error", error: err });
  }
};

export const getAllBookings = async (req: Request, res: Response) => {
  try {
    const { customerId } = req.query;

    const filter: any = {};
    if (customerId) filter.customerId = customerId;

    const bookings = await bookingService.getAllBookings(filter);

    return res.status(200).json({ success: true, bookings });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching bookings", error });
  }
};

// 📌 Cancel booking
export const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    await bookingService.cancelBooking(id, res);

    return res
      .status(200)
      .json({ success: true, message: "Booking cancelled successfully" });
  } catch (error) {
    next(error);
  }
};
