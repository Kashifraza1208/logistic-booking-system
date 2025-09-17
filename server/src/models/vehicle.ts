import mongoose from "mongoose";

export interface IVehicle extends Document {
  name: string;
  capacityKg: number;
  tyres: number;
  createdAt: Date;
}

const vehicalSchama = new mongoose.Schema<IVehicle>({
  name: { type: String, required: true },
  capacityKg: { type: Number, required: true },
  tyres: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IVehicle>("Vehicle", vehicalSchama);
