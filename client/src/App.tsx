import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.tsx";
import Home from "./pages/Home.tsx";
import SearchAndBook from "./pages/SearchAndBook.tsx";
import { ToastContainer } from "react-toastify";
import VehicleForm from "./pages/VehicleForm.tsx";
import BookingsPage from "./pages/BookingsPage.tsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-vehicle" element={<VehicleForm />} />

          <Route path="/search-and-book" element={<SearchAndBook />} />
          <Route path="/view-bookings" element={<BookingsPage />} />
        </Routes>
        <ToastContainer />
      </div>
    </div>
  );
}

export default App;
