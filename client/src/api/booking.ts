import axios from "axios";

const API_URL = "http://localhost:8000/api";

export const findAvailableVehicles = async (q: any) => {
  const res = await axios.get(`${API_URL}/vehicles/available?${q}`);
  return res.data;
};

export const createBooking = async (data: any) => {
  const res = await axios.post(`${API_URL}/booking`, data);
  return res.data;
};

export const getAllBookings = async () => {
  const res = await axios.get(`${API_URL}/booking?customerId=CUST12345`);
  return res.data;
};

export const cancelBooking = async (id: string) => {
  const res = await axios.delete(`${API_URL}/booking/${id}`);
  return res.data;
};
