import { Menu } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full h-full bg-white overflow-auto relative">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-gray-200 border-b border-gray-400">
        <Link to="/" className="text-xl font-bold tracking-wide">ROOMERANG</Link>
        <button className="p-1" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-[57px] right-4 bg-white border border-gray-400 rounded shadow-lg z-50 w-56">
          <Link
            to="/"
            className="block px-4 py-3 hover:bg-gray-100 border-b border-gray-200"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/manage"
            className="block px-4 py-3 hover:bg-gray-100 border-b border-gray-200"
            onClick={() => setMenuOpen(false)}
          >
            Manage Reservation
          </Link>
          <Link
            to="/staff"
            className="block px-4 py-3 hover:bg-gray-100"
            onClick={() => setMenuOpen(false)}
          >
            Staff Dashboard
          </Link>
        </div>
      )}

      {/* Hero Image Placeholder */}
      <div className="mx-4 mt-6 h-48 border-2 border-dashed border-gray-400 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600 text-center px-4">Hero Image / Hotel Banner</p>
      </div>

      {/* Find Your Room Card */}
      <div className="mx-4 mt-6 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">Find Your Room</h2>

        {/* Date Inputs */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1">
            <label className="block text-sm text-gray-600 mb-1">Check-in Date</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded text-sm"
              placeholder="MM/DD/YYYY"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm text-gray-600 mb-1">Check-out Date</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded text-sm"
              placeholder="MM/DD/YYYY"
            />
          </div>
        </div>

        {/* Search Button */}
        <button
          onClick={() => navigate('/search')}
          className="w-full bg-gray-800 text-white py-3 rounded font-medium hover:bg-gray-700 transition-colors"
        >
          Search Availability
        </button>
      </div>

      {/* Active Campaigns Card */}
      <div className="mx-4 mt-6 mb-6 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-4">Active Campaigns</h2>

        {/* Campaign Box */}
        <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
          <h3 className="font-bold text-gray-900 mb-2">Early Bird Discount!</h3>
          <p className="text-gray-700 text-sm mb-2">Book 30+ days in advance and save 20%</p>
          <p className="text-red-600 text-xs font-medium">Non-Refundable</p>
        </div>
      </div>
    </div>
  );
}
