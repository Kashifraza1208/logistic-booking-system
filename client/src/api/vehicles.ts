import axios from "axios";
import type { IVehicle } from "../types";

const API_URL = "http://localhost:8000/api/vehicles";

export const addVehicle = async (vehicle: IVehicle) => {
  const res = await axios.post(API_URL, vehicle);
  return res.data;
};
