export interface IVehicle {
  _id?: string;
  name: string;
  capacityKg: number;
  tyres: number;
  createdAt?: string;
}

export interface IBooking {
  _id?: string;
  vehicleId: string;
  fromPincode: string;
  toPincode: string;
  startTime: string;
  endTime?: string;
  customerId: string;
  createdAt?: string;
}
