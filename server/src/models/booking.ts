import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
  vehicleId: mongoose.Types.ObjectId;
  fromPincode: string;
  toPincode: string;
  startTime: Date;
  endTime: Date;
  customerId: string;
  createdAt: Date;
}

const bookingSchema = new Schema<IBooking>({
  vehicleId: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
  fromPincode: { type: String, required: true },
  toPincode: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  customerId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

bookingSchema.index({ vehicleId: 1, startTime: 1, endTime: 1 });

export default mongoose.model<IBooking>("Booking", bookingSchema);
