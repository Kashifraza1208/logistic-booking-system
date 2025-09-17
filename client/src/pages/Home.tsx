import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-gray-50 text-center px-4">
      <div className="max-w-4xl mx-auto py-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4 animate-fadeInDown">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-700">
            Streamline Your Fleet Management
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fadeInUp">
          FleetLink provides an intuitive and powerful way to manage your
          vehicles, track availability, and handle all your bookings with ease.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/add-vehicle"
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform transition-transform duration-300 hover:-translate-y-1 animate-pulse"
          >
            ➕ Add a New Vehicle
          </Link>
          <Link
            to="/search-and-book"
            className="bg-white text-gray-800 font-bold py-3 px-8 rounded-full border border-gray-300 shadow-md hover:shadow-lg transform transition-transform duration-300 hover:-translate-y-1"
          >
            📋 Book a Vehicle
          </Link>
        </div>
      </div>
    </div>
  );
}
