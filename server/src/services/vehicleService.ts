import Vehicle, { IVehicle } from "../models/vehicle";

export const createVehicle = async (
  data: Partial<IVehicle>
): Promise<IVehicle> => {
  const vehicle = new Vehicle(data);
  return await vehicle.save();
};
