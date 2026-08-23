import { Menu, AlertTriangle } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

export default function ManageReservation() {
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

      {/* Page Title */}
      <div className="px-4 py-4">
        <h2 className="text-2xl font-bold text-gray-900">Manage Your Reservation</h2>
      </div>

      {/* Look Up Booking Card */}
      <div className="mx-4 mt-2 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Look Up Booking</h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Booking Reference No</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
              placeholder=""
            />
          </div>
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email Address</label>
            <input 
              type="email" 
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
              placeholder=""
            />
          </div>

          <button className="w-full bg-gray-800 text-white py-3 rounded font-medium hover:bg-gray-700 transition-colors">
            Find Reservation
          </button>
        </div>
      </div>

      {/* Reservation Details Card */}
      <div className="mx-4 mt-4 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Reservation Details</h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Ref:</span>
            <span className="font-medium text-gray-900">ROM-20260715-0042</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Room:</span>
            <span className="font-medium text-gray-900">Deluxe Room</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Dates:</span>
            <span className="font-medium text-gray-900">15 Jul — 18 Jul 2026</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Status:</span>
            <span className="font-medium text-green-600">Confirmed</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mx-4 mt-4 flex gap-2">
        <button className="flex-1 bg-white text-gray-700 border border-gray-400 py-2.5 rounded font-medium hover:bg-gray-50 transition-colors">
          Modify Dates
        </button>
        <button className="flex-1 bg-red-50 text-red-600 border border-red-400 py-2.5 rounded font-medium hover:bg-red-100 transition-colors">
          Cancel Booking
        </button>
      </div>

      {/* Disclaimer Box */}
      <div className="mx-4 mt-4 mb-6 bg-gray-100 border border-gray-300 rounded p-3 flex gap-2">
        <AlertTriangle className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-700">
          Cancellations made less than 48 hours before check-in are non-refundable. Early bird discount bookings are strictly non-refundable.
        </p>
      </div>
    </div>
  );
}
