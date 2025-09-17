import React, { useEffect, useState } from "react";
import { FaTruck, FaMapPin, FaTrashAlt, FaBox } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { cancelBooking, getAllBookings } from "../api/booking";
import { toast } from "react-toastify";

const mockCancelBooking = async (id: string) => {
  console.log(`Cancelling booking with ID: ${id}`);
  return { success: true };
};

interface Vehicle {
  _id: string;
  name: string;
  capacityKg: number;
  tyres: number;
}

interface Booking {
  _id: string;
  vehicleId: Vehicle;
  fromPincode: string;
  toPincode: string;
  startTime: string;
  endTime: string;
  customerId: string;
  createdAt: string;
}

const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await getAllBookings();
      if (res.success) {
        setBookings(res.bookings);
        setError(null);
      }
    } catch (err: any) {
      setError("Failed to fetch bookings. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const cancelBookingForRow = async (id: string) => {
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;
    try {
      setLoading(true);
      const res = await cancelBooking(id);
      if (res.success) {
        fetchBookings();
        toast.success(res.message);
      }
    } catch (err: any) {
      toast.error("Failed to cancel booking. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const formatDateTime = (isoString: string) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold text-gray-800">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              Your Bookings
            </span>
          </h1>
          <button
            onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-300 transition-colors"
          >
            Refresh List
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center p-12 bg-white rounded-xl shadow-lg">
            <svg
              className="animate-spin h-8 w-8 text-blue-500 mr-3"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span className="text-lg text-gray-600">Loading bookings...</span>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!loading && bookings.length === 0 && !error && (
          <div className="text-center p-12 bg-white rounded-xl shadow-lg">
            <FaTruck className="h-20 w-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800">
              No bookings found.
            </h3>
            <p className="mt-2 text-gray-500">
              You haven't made any bookings yet.
            </p>
          </div>
        )}

        {bookings.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-600 text-white text-left text-sm uppercase tracking-wider rounded-t-xl">
                    <th className="p-4 rounded-tl-xl">Vehicle</th>
                    <th className="p-4">Capacity</th>
                    <th className="p-4">Route</th>
                    <th className="p-4">Start Time</th>
                    <th className="p-4">End Time</th>
                    <th className="p-4">Customer ID</th>
                    <th className="p-4 rounded-tr-xl">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr
                      key={b._id}
                      className="border-b last:border-0 hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="p-4 font-semibold text-gray-800">
                        <div className="flex items-center gap-2">
                          <FaTruck className="text-blue-500" />
                          {b.vehicleId?.name || "N/A"}
                        </div>
                      </td>
                      <td className="p-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <FaBox className="text-gray-400" />
                          {b.vehicleId?.capacityKg} Kg
                        </div>
                      </td>
                      <td className="p-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <FaMapPin className="text-red-500" />
                          <span className="font-medium text-gray-800">
                            {b.fromPincode}
                          </span>
                          <span className="text-gray-400">→</span>
                          <span className="font-medium text-gray-800">
                            {b.toPincode}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <FaRegCalendarAlt className="text-gray-400" />
                          <span>{formatDateTime(b.startTime)}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <FaRegCalendarAlt className="text-gray-400" />
                          <span>{formatDateTime(b.endTime)}</span>
                        </div>
                      </td>
                      <td className="p-4 text-gray-600 font-mono">
                        {b.customerId}
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() => cancelBookingForRow(b._id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-red-600 transition-colors"
                        >
                          <FaTrashAlt />
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsPage;
