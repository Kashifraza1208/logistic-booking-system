import React, { useState } from "react";
import { FaTruck, FaBox, FaTired } from "react-icons/fa";
import { addVehicle } from "../api/vehicles";
import { toast } from "react-toastify";
import Loader from "../components/Loader";

export default function AddVehicle() {
  const [name, setName] = useState("");
  const [capacityKg, setCapacityKg] = useState<number>(0);
  const [tyres, setTyres] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    capacityKg: "",
    tyres: "",
  });

  const validate = () => {
    const newErrors = { name: "", capacityKg: "", tyres: "" };
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Vehicle name is required.";
      isValid = false;
    } else if (name.length > 100) {
      newErrors.name = "Name too long.";
      isValid = false;
    }

    if (capacityKg <= 0 || capacityKg > 50000) {
      newErrors.capacityKg = "Capacity must be between 1 and 50000 kg.";
      isValid = false;
    }

    if (tyres < 2 || tyres > 20) {
      newErrors.tyres = "Must have between 2 and 20 tyres.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await addVehicle({ name, capacityKg, tyres });

      if (response.success) {
        toast.success(response.message || "Vehicle added successfully");
        setName("");
        setCapacityKg(0);
        setTyres(0);
        setErrors({ name: "", capacityKg: "", tyres: "" });
      } else {
        toast.error(response.message || "Failed to add vehicle");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Add New Vehicle
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Expand your fleet with a new logistics vehicle.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 transform transition-transform duration-300 hover:scale-[1.01]">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full shadow-lg">
              <FaTruck className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mt-4">
              Vehicle Details
            </h2>
            <p className="text-gray-500 mt-1">
              Enter the specifications for your new vehicle.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                <FaTruck className="h-4 w-4 mr-2 text-blue-500" />
                Vehicle Name
              </label>
              <input
                type="text"
                placeholder="e.g., Heavy Duty Truck Alpha"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                <FaBox className="h-4 w-4 mr-2 text-blue-500" />
                Capacity (KG)
              </label>
              <input
                type="number"
                placeholder="e.g., 1000"
                value={capacityKg}
                onChange={(e) => setCapacityKg(Number(e.target.value))}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
              />
              {errors.capacityKg && (
                <p className="mt-1 text-sm text-red-500">{errors.capacityKg}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                <FaTired className="h-4 w-4 mr-2 text-blue-500" />
                Number of Tyres
              </label>
              <input
                type="number"
                placeholder="e.g., 6"
                value={tyres}
                onChange={(e) => setTyres(Number(e.target.value))}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
              />
              {errors.tyres && (
                <p className="mt-1 text-sm text-red-500">{errors.tyres}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-12 flex justify-center items-center text-base font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Add Vehicle to Fleet {loading && <Loader />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
