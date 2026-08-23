import { Menu } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useState } from "react";

export default function BookingPage() {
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

      {/* Room Info */}
      <div className="px-4 py-4 border-b border-gray-300">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Deluxe Room</h2>
        <p className="text-sm text-gray-600">
          15 Jul — 18 Jul · 3 nights · ₺1,860 total
        </p>
      </div>

      {/* Photo Gallery Placeholder */}
      <div className="mx-4 mt-4 h-48 border-2 border-dashed border-gray-400 bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600 text-center px-4">Room Photo Gallery</p>
      </div>

      {/* Guest Information Card */}
      <div className="mx-4 mt-4 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Guest Information</h3>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Full Name</label>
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
          
          <div>
            <label className="block text-sm text-gray-600 mb-1">Phone Number</label>
            <input 
              type="tel" 
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
              placeholder=""
            />
          </div>
        </div>
      </div>

      {/* Payment Details Card */}
      <div className="mx-4 mt-4 bg-gray-50 border border-gray-300 rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-4">Payment Details (Deposit)</h3>
        
        {/* Deposit Info Box */}
        <div className="bg-gray-200 border border-gray-400 rounded p-3 mb-4 text-sm">
          <p className="text-gray-800 mb-1">Deposit: <span className="font-medium">₺930 (50% of total)</span></p>
          <p className="text-gray-800">Remaining at check-in: <span className="font-medium">₺930</span></p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Card Number</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
              placeholder=""
            />
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">Expiry (MM/YY)</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
                placeholder=""
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-600 mb-1">CVV</label>
              <input 
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 bg-white rounded"
                placeholder=""
              />
            </div>
          </div>
        </div>
      </div>

      {/* Account Creation Checkbox */}
      <div className="mx-4 mt-4 flex items-start gap-2">
        <input 
          type="checkbox" 
          id="create-account"
          className="mt-1 w-4 h-4 border border-gray-400 rounded"
        />
        <label htmlFor="create-account" className="text-sm text-gray-700">
          Create an account for future promotions (optional)
        </label>
      </div>

      {/* Confirm Button */}
      <div className="mx-4 mt-6 mb-6">
        <button
          onClick={() => navigate('/confirmation')}
          className="w-full bg-gray-800 text-white py-3 rounded font-medium hover:bg-gray-700 transition-colors"
        >
          Pay Deposit & Confirm Booking
        </button>
      </div>
    </div>
  );
}
