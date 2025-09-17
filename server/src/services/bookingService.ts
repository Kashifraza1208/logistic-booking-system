import { estimatedRideDurationHours } from "../utils/duration";
import Vehicle from "../models/vehicle";
import Booking, { IBooking } from "../models/booking";
import { Response } from "express";

export const checkAvailablity = async (
  capacityRequired: number,
  fromPincode: string,
  toPincode: string,
  startTime: Date
) => {
  const duration = estimatedRideDurationHours(fromPincode, toPincode);
  const endTime = new Date(startTime.getTime() + duration * 3600 * 1000);

  const candidates = await Vehicle.find({
    capacityKg: { $gte: capacityRequired },
  });

  const available = [];

  for (const v of candidates) {
    const conflict = await Booking.findOne({
      vehicleId: v._id,
      startTime: { $lt: endTime },
      endTime: { $gte: startTime },
    });

    if (!conflict) {
      available.push({
        vehicle: v,
        estimatedRideDurationHours: duration,
      });
    }
  }

  return available;
};

export const createBooking = async (
  vehicleId: string,
  fromPincode: string,
  toPincode: string,
  startTime: Date,
  customerId: string
): Promise<IBooking | null> => {
  const vehicle = await Vehicle.findById(vehicleId);

  if (!vehicle) return null;

  const duration = estimatedRideDurationHours(fromPincode, toPincode);
  const endTime = new Date(startTime.getTime() + duration * 3600 * 1000);

  const conflict = await Booking.findOne({
    vehicleId,
    startTime: { $lt: endTime },
    endTime: { $gt: startTime },
  });

  if (conflict) {
    throw new Error("Conflict");
  }

  const booking = new Booking({
    vehicleId,
    fromPincode,
    toPincode,
    startTime,
    endTime,
    customerId,
  });
  return await booking.save();
};

export const getAllBookings = async (filter: any) => {
  const bookings = await Booking.find(filter)
    .populate("vehicleId", "name capacityKg tyres")
    .sort({ startTime: -1 });

  return bookings;
};

export const cancelBooking = async (id: string, res: Response) => {
  const booking = await Booking.findById(id);
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  await Booking.findByIdAndDelete(id);
};
