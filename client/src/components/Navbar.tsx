import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkClass = (path: string) =>
    `relative py-2 px-4 rounded-full font-medium transition-all duration-300 ease-in-out
    ${
      pathname === path
        ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg"
        : "text-gray-200 hover:text-white hover:bg-gray-700/50"
    }`;

  return (
    <nav className="bg-gray-800 backdrop-filter backdrop-blur-lg bg-opacity-80 py-3 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span role="img" aria-label="car" className="text-3xl">
            🚗
          </span>
          <h1 className="text-2xl font-extrabold text-white tracking-wide">
            FleetLink
          </h1>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Link to="/" className={linkClass("/")}>
            Home
          </Link>
          <Link to="/add-vehicle" className={linkClass("/add-vehicle")}>
            Add Vehicle
          </Link>
          <Link to="/search-and-book" className={linkClass("/search-and-book")}>
            Search & Book
          </Link>
          <Link to="/view-bookings" className={linkClass("/view-bookings")}>
            View Bookings
          </Link>
        </div>
      </div>
    </nav>
  );
}
