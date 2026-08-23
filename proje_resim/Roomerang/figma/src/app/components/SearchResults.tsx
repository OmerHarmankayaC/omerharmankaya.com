import { Menu, ChevronDown } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useState } from "react";

const rooms = [
  {
    id: 1,
    name: "Standard Room",
    pricePerNight: 850,
    total: 2550,
    nonRefundable: false,
  },
  {
    id: 2,
    name: "Deluxe Room",
    pricePerNight: 620,
    total: 1860,
    nonRefundable: true,
  },
  {
    id: 3,
    name: "Suite",
    pricePerNight: 1400,
    total: 4200,
    nonRefundable: false,
  },
];

export default function SearchResults() {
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

      {/* Search Summary */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-300">
        <p className="text-sm text-gray-700">
          Check-in: <span className="font-medium">15 Jul</span> — Check-out: <span className="font-medium">18 Jul</span> <span className="text-gray-600">(3 nights)</span>
        </p>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300">
        <p className="text-sm font-medium">3 rooms available</p>
        <button className="flex items-center gap-1 text-sm text-gray-700 border border-gray-300 px-2 py-1 rounded bg-white">
          <span>Sort: Price ↑</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Room Results */}
      <div className="px-4 py-4 space-y-3">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-gray-50 border border-gray-300 rounded-lg p-4"
          >
            <div className="flex items-start justify-between">
              {/* Left Side */}
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{room.name}</h3>
                {room.nonRefundable && (
                  <span className="inline-block bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded mb-2">
                    Non-Refundable
                  </span>
                )}
                <p className="text-sm text-gray-600">₺{room.pricePerNight.toLocaleString()}/night</p>
              </div>

              {/* Right Side */}
              <div className="text-right">
                <p className="text-xs text-gray-600 mb-1">Total</p>
                <p className="font-bold text-gray-900 mb-2">₺{room.total.toLocaleString()}</p>
                <button
                  onClick={() => navigate('/booking')}
                  className="bg-gray-800 text-white text-sm px-4 py-1.5 rounded hover:bg-gray-700 transition-colors"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
