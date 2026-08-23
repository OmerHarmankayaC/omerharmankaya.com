import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, Link } from "react-router";

const daysOfWeek = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

// Calendar data for July 2026 (starting on Wednesday)
const calendarDays = [
  { day: null, occupancy: null },
  { day: null, occupancy: null },
  { day: 1, occupancy: null },
  { day: 2, occupancy: null },
  { day: 3, occupancy: "high" },
  { day: 4, occupancy: null },
  { day: 5, occupancy: null },
  { day: 6, occupancy: null },
  { day: 7, occupancy: "high" },
  { day: 8, occupancy: null },
  { day: 9, occupancy: null },
  { day: 10, occupancy: "medium" },
  { day: 11, occupancy: null },
  { day: 12, occupancy: null },
  { day: 13, occupancy: null },
  { day: 14, occupancy: "low" },
  { day: 15, occupancy: "medium" },
  { day: 16, occupancy: null },
  { day: 17, occupancy: null },
  { day: 18, occupancy: null },
  { day: 19, occupancy: null },
  { day: 20, occupancy: "high" },
  { day: 21, occupancy: null },
  { day: 22, occupancy: null },
  { day: 23, occupancy: null },
  { day: 24, occupancy: null },
  { day: 25, occupancy: "low" },
  { day: 26, occupancy: null },
  { day: 27, occupancy: null },
  { day: 28, occupancy: null },
  { day: 29, occupancy: null },
  { day: 30, occupancy: null },
  { day: 31, occupancy: null },
];

const getOccupancyColor = (occupancy: string | null) => {
  switch (occupancy) {
    case "low":
      return "bg-green-100";
    case "medium":
      return "bg-yellow-100";
    case "high":
      return "bg-red-100";
    default:
      return "bg-white";
  }
};

export default function StaffDashboard() {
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
          className="px-3 py-1.5 bg-gray-800 text-white text-sm rounded hover:bg-gray-700 transition-colors whitespace-nowrap"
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
          className="px-3 py-1.5 bg-gray-200 text-gray-700 text-sm rounded hover:bg-gray-300 transition-colors whitespace-nowrap"
        >
          Inventory
        </Link>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-300">
        <h2 className="text-xl font-bold text-gray-900">July 2026</h2>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center border border-gray-400 rounded bg-white hover:bg-gray-50">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-400 rounded bg-white hover:bg-gray-50">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="px-4 py-4">
        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-600 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((item, index) => (
            <button
              key={index}
              onClick={() => item.day && navigate('/staff/daily')}
              className={`aspect-square flex items-center justify-center border border-gray-300 text-sm ${
                item.day ? getOccupancyColor(item.occupancy) : "bg-white border-transparent"
              } ${item.day ? "hover:border-gray-400 cursor-pointer" : ""}`}
              disabled={!item.day}
            >
              {item.day || ""}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="px-4 py-3 flex items-center justify-center gap-4 text-sm border-t border-gray-300">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="text-gray-700">Low</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="text-gray-700">Medium</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="text-gray-700">High Occupancy</span>
        </div>
      </div>

      {/* Hint Text */}
      <div className="px-4 pb-6 text-center">
        <p className="text-sm italic text-gray-600">
          Click a day to view reservations for that date
        </p>
      </div>
    </div>
  );
}
