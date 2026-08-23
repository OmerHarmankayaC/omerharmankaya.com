import { useNavigate, Link } from "react-router";

export default function StaffDailyReservations() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-white overflow-auto">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-gray-300 border-b border-gray-400">
        <Link to="/" className="text-xl font-bold tracking-wide">ROOMERANG</Link>
        <span className="text-sm font-medium text-gray-700">Staff Dashboard</span>
      </header>

      {/* Staff Navigation */}
      <div className="px-4 py-3 border-b border-gray-300 flex gap-2 overflow-x-auto">
        <Link
          to="/staff"
          className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
        >
          Calendar
        </Link>
        <Link
          to="/staff/daily"
          className="px-3 py-1.5 bg-gray-800 text-white text-sm rounded hover:bg-gray-700 transition-colors whitespace-nowrap"
        >
          Daily View
        </Link>
        <Link
          to="/staff/walk-in"
          className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
        >
          Walk-in
        </Link>
        <Link
          to="/staff/inventory"
          className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
        >
          Inventory
        </Link>
      </div>

      {/* Page Title and Summary */}
      <div className="px-4 py-4 border-b border-gray-300">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">July 15, 2026</h2>
        <p className="text-sm text-gray-600">3 reservations · 2 arriving · 1 checked in</p>
      </div>

      {/* Reservation Cards */}
      <div className="px-4 py-4 space-y-3">
        {/* Card 1 - Ali Yılmaz */}
        <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
          <div className="flex justify-between mb-3">
            <div>
              <h3 className="font-bold text-gray-900 mb-0.5">Ali Yılmaz</h3>
              <p className="text-sm text-gray-700 mb-1">Room 101</p>
              <p className="text-sm text-orange-600 font-medium">Arriving</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-0.5">Deposit: ₺930</p>
              <p className="text-sm font-bold text-gray-900">Remaining: ₺930</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-white border border-gray-400 rounded py-2 text-sm font-medium hover:bg-gray-50">
              💵 Cash
            </button>
            <button className="flex-1 bg-white border border-gray-400 rounded py-2 text-sm font-medium hover:bg-gray-50">
              💳 Card
            </button>
          </div>
        </div>

        {/* Card 2 - Sarah Johnson */}
        <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
          <div className="flex justify-between">
            <div>
              <h3 className="font-bold text-gray-900 mb-0.5">Sarah Johnson</h3>
              <p className="text-sm text-gray-700 mb-1">Room 204</p>
              <p className="text-sm text-green-600 font-medium">Checked In</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-0.5">Deposit: ₺600</p>
              <p className="text-sm font-bold text-gray-900">Remaining: Paid</p>
            </div>
          </div>
        </div>

        {/* Card 3 - Mehmet Demir */}
        <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
          <div className="flex justify-between mb-3">
            <div>
              <h3 className="font-bold text-gray-900 mb-0.5">Mehmet Demir</h3>
              <p className="text-sm text-gray-700 mb-1">Room 112</p>
              <p className="text-sm text-orange-600 font-medium">Arriving</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-0.5">Deposit: ₺425</p>
              <p className="text-sm font-bold text-gray-900">Remaining: ₺425</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-white border border-gray-400 rounded py-2 text-sm font-medium hover:bg-gray-50">
              💵 Cash
            </button>
            <button className="flex-1 bg-white border border-gray-400 rounded py-2 text-sm font-medium hover:bg-gray-50">
              💳 Card
            </button>
          </div>
        </div>
      </div>

      {/* Register Walk-in Button */}
      <div className="px-4 pb-6">
        <button
          onClick={() => navigate('/staff/walk-in')}
          className="w-full bg-gray-800 text-white py-3 rounded font-medium hover:bg-gray-700 transition-colors"
        >
          + Register Walk-in Guest
        </button>
      </div>
    </div>
  );
}
