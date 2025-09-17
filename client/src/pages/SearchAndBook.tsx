import React, { useState } from "react";
import {
  FaSearch,
  FaCalendarAlt,
  FaMapPin,
  FaBox,
  FaTruck,
  FaClock,
  FaCheckCircle,
  FaTired,
} from "react-icons/fa";
import { FaTruckLoading } from "react-icons/fa";
import { createBooking, findAvailableVehicles } from "../api/booking";
import Loading from "../components/Loader";
import { toast } from "react-toastify";

export default function SearchAndBook() {
  const [capacityRequired, setCapacityRequired] = useState<number | string>("");
  const [fromPincode, setFromPincode] = useState("");
  const [toPincode, setToPincode] = useState("");
  const [startTime, setStartTime] = useState<Date | null>(null);

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [lastSearch, setLastSearch] = useState<any | null>(null);

  const [errors, setErrors] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });

  const validate = () => {
    const newErrors = {
      capacityRequired: "",
      fromPincode: "",
      toPincode: "",
      startTime: "",
    };
    let isValid = true;

    const capacity = Number(capacityRequired);
    if (isNaN(capacity) || capacity <= 0 || capacity > 50000) {
      newErrors.capacityRequired = "Capacity must be between 1 and 50000 kg.";
      isValid = false;
    }

    if (!fromPincode.match(/^\d{6}$/)) {
      newErrors.fromPincode = "Enter a valid 6-digit pincode.";
      isValid = false;
    }

    if (!toPincode.match(/^\d{6}$/)) {
      newErrors.toPincode = "Enter a valid 6-digit pincode.";
      isValid = false;
    }

    if (!startTime) {
      newErrors.startTime = "Please select a start date and time.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSearching(true);

    const q = new URLSearchParams({
      capacityRequired: String(capacityRequired),
      fromPincode,
      toPincode,
      startTime: startTime ? startTime.toISOString() : "",
    }).toString();

    try {
      const results = await findAvailableVehicles(q);
      setLastSearch({ fromPincode, toPincode, startTime });
      if (results.success) {
        setSearchResults(results.available);
        setCapacityRequired("");
        setStartTime(null);
        setFromPincode("");
        setToPincode("");
      } else {
        toast.error(results.message);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Error searching vehicles:", error.message);
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setIsSearching(false);
    }
  };

  console.log(searchResults);

  const handleBookVehicle = async (vehicle: any) => {
    if (!lastSearch) return;

    try {
      const results = await createBooking({
        vehicleId: vehicle._id,
        customerId: "CUST12345",
        fromPincode: lastSearch.fromPincode,
        toPincode: lastSearch.toPincode,
        startTime: lastSearch.startTime,
      });

      if (results.success) {
        toast.success(results.message);
      } else {
        toast.error(results.error);
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Search & Book Vehicles
            </span>
          </h1>
          <p className="text-lg text-gray-600">
            Find the perfect vehicle for your logistics needs in seconds.
          </p>
        </div>

        {/* Search Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 transform transition-transform duration-300 hover:scale-[1.01]">
          <div className="flex flex-col items-center mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full shadow-lg">
              <FaSearch className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mt-4">
              Search Availability
            </h2>
            <p className="text-gray-500 mt-1">
              Enter your requirements to find matching vehicles.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="space-y-2">
              <label className="block text-gray-700 font-semibold flex items-center">
                <FaBox className="h-4 w-4 mr-2 text-blue-500" />
                Capacity Required (KG)
              </label>
              <input
                type="number"
                placeholder="e.g., 500"
                value={capacityRequired}
                onChange={(e) => setCapacityRequired(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              {errors.capacityRequired && (
                <p className="text-sm text-red-500">
                  {errors.capacityRequired}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-gray-700 font-semibold flex items-center">
                <FaMapPin className="h-4 w-4 mr-2 text-blue-500" />
                From Pincode
              </label>
              <input
                type="text"
                placeholder="e.g., 400001"
                value={fromPincode}
                onChange={(e) => setFromPincode(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              {errors.fromPincode && (
                <p className="text-sm text-red-500">{errors.fromPincode}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-gray-700 font-semibold flex items-center">
                <FaMapPin className="h-4 w-4 mr-2 text-purple-500" />
                To Pincode
              </label>
              <input
                type="text"
                placeholder="e.g., 400050"
                value={toPincode}
                onChange={(e) => setToPincode(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              {errors.toPincode && (
                <p className="text-sm text-red-500">{errors.toPincode}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-gray-700 font-semibold flex items-center">
                <FaCalendarAlt className="h-4 w-4 mr-2 text-blue-500" />
                Start Date
              </label>
              {/* Note: A proper date picker would require a library. This is a basic input */}
              <input
                type="date"
                onChange={(e) => setStartTime(new Date(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
              {errors.startTime && (
                <p className="text-sm text-red-500">{errors.startTime}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full flex items-center justify-center h-12 text-base font-semibold text-white rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
                disabled={isSearching}
              >
                Search Available Vehicles {isSearching && <Loading />}
              </button>
            </div>
          </form>
        </div>

        {/* Search Results Section */}
        {searchResults.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 text-center">
              Available Vehicles ({searchResults.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((vehicle: any) => {
                if (vehicle && vehicle.vehicle) {
                  return (
                    <div
                      key={vehicle.vehicle._id}
                      className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold flex items-center">
                          <FaTruckLoading className="h-6 w-6 mr-2 text-blue-600" />
                          {vehicle.vehicle.name}
                        </h3>
                        <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-sm">
                          Available
                        </span>
                      </div>
                      <div className="space-y-2 text-gray-600">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center">
                            <FaBox className="mr-2" />
                            Capacity:
                          </span>
                          <span className="font-semibold text-gray-800">
                            {vehicle.vehicle.capacityKg} KG
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center">
                            <FaTired className="mr-2" />
                            Tyres:
                          </span>
                          <span className="font-semibold text-gray-800">
                            {vehicle.vehicle.tyres}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center">
                            <FaClock className="mr-2" />
                            Est. Duration:
                          </span>
                          <span className="font-semibold text-blue-600">
                            {vehicle.estimatedRideDurationHours}h
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleBookVehicle(vehicle.vehicle)}
                        className="w-full mt-6 bg-blue-600 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all"
                      >
                        <div className="flex items-center justify-center">
                          <FaCheckCircle className="mr-2" />
                          Book Now
                        </div>
                      </button>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        )}

        {searchResults.length === 0 && lastSearch && !isSearching && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <FaTruckLoading className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              No Available Vehicles
            </h3>
            <p className="text-gray-600">
              No vehicles match your search criteria. Try adjusting your
              requirements or selecting a different time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
