import { Link } from "react-router";

export default function StaffInventory() {
  const rooms = [
    { room: "101", type: "Standard", price: "₺850", status: "Occupied", statusColor: "text-red-600" },
    { room: "102", type: "Standard", price: "₺850", status: "Available", statusColor: "text-green-600" },
    { room: "201", type: "Deluxe", price: "₺1,200", status: "Available", statusColor: "text-green-600" },
    { room: "204", type: "Deluxe", price: "₺1,200", status: "Occupied", statusColor: "text-red-600" },
    { room: "301", type: "Suite", price: "₺1,800", status: "Available", statusColor: "text-green-600" },
  ];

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
          className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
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
          className="px-3 py-1.5 bg-gray-800 text-white text-sm rounded hover:bg-gray-700 transition-colors whitespace-nowrap"
        >
          Inventory
        </Link>
      </div>

      {/* Title and New Campaign Button */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-300">
        <h2 className="text-xl font-bold text-gray-900">Room Inventory & Pricing</h2>
        <button className="px-3 py-1.5 border border-gray-400 rounded bg-white text-sm font-medium hover:bg-gray-50">
          + New Campaign
        </button>
      </div>

      {/* Active Campaign Info Box */}
      <div className="mx-4 mt-4 bg-yellow-50 border border-yellow-300 rounded-lg p-3">
        <p className="font-bold text-gray-900 mb-1">Active Campaign: Early Bird 20%</p>
        <p className="text-sm text-gray-600">Valid for bookings 30+ days in advance · Non-refundable</p>
      </div>

      {/* Room Inventory Table */}
      <div className="mx-4 mt-4 mb-6">
        {/* Table Header */}
        <div className="grid grid-cols-[60px_80px_100px_1fr_50px] gap-2 px-3 py-2 border-b border-gray-400 bg-gray-100">
          <div className="text-xs font-medium text-gray-600">Room</div>
          <div className="text-xs font-medium text-gray-600">Type</div>
          <div className="text-xs font-medium text-gray-600">Price/Night</div>
          <div className="text-xs font-medium text-gray-600">Status</div>
          <div className="text-xs font-medium text-gray-600">Action</div>
        </div>

        {/* Table Rows */}
        {rooms.map((room, index) => (
          <div
            key={index}
            className="grid grid-cols-[60px_80px_100px_1fr_50px] gap-2 px-3 py-3 border-b border-gray-200 items-center"
          >
            <div className="text-sm text-gray-900">{room.room}</div>
            <div className="text-sm text-gray-900">{room.type}</div>
            <div className="text-sm text-gray-900">{room.price}</div>
            <div className={`text-sm font-medium ${room.statusColor}`}>{room.status}</div>
            <div>
              <button className="text-xs text-blue-600 hover:underline">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
