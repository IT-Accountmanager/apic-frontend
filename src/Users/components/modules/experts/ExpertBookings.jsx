import { useState, useEffect, useRef } from "react";
import { Search, Loader2, ChevronDown, Calendar as CalendarIcon, X, User, Clock, Calendar } from "lucide-react";
import expertService from "../../../service/expertService";

const statusFilters = [
  { id: "All", label: "All Status" },
  { id: "CONFIRMED", label: "Confirmed" },
  { id: "PENDING", label: "Pending" },
  { id: "CANCELLED", label: "Cancelled" },
  { id: "COMPLETED", label: "Completed" },
];

const dateFilters = [
  { id: "all", label: "All Dates" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "last7days", label: "Last 7 Days" },
  { id: "thisMonth", label: "This Month" },
  { id: "custom", label: "Custom Date" },
];

export default function ExpertBookings() {
  const [query, setQuery] = useState("");
  const [activeStatusFilter, setActiveStatusFilter] = useState("All");
  const [activeDateFilter, setActiveDateFilter] = useState("today");
  const [customDate, setCustomDate] = useState("");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [showCustomDatePopup, setShowCustomDatePopup] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const statusRef = useRef(null);
  const dateRef = useRef(null);
  const customDateRef = useRef(null);

  const userId = localStorage.getItem('userId');

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (statusRef.current && !statusRef.current.contains(event.target)) {
        setShowStatusDropdown(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target)) {
        setShowDateDropdown(false);
      }
      if (customDateRef.current && !customDateRef.current.contains(event.target)) {
        setShowCustomDatePopup(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (userId) {
      fetchBookings();
    } else {
      setError("User not logged in. Please login again.");
      setLoading(false);
    }
  }, [userId]);

  const fetchBookings = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await expertService.getExpertBookingsByUser(userId);
      console.log("Expert bookings response:", response);

      let bookingsData = [];
      if (Array.isArray(response)) {
        bookingsData = response;
      } else if (response.data && Array.isArray(response.data)) {
        bookingsData = response.data;
      } else if (response.success && response.data && Array.isArray(response.data)) {
        bookingsData = response.data;
      } else {
        bookingsData = [];
        setError(response.message || "No expert bookings found.");
      }

      setBookings(bookingsData);
    } catch (err) {
      console.error("Error fetching expert bookings:", err);
      setError(err.message || "Failed to load expert bookings. Please try again.");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      CONFIRMED: "bg-green-100 text-green-700 border-green-200",
      PENDING: "bg-yellow-100 text-yellow-700 border-yellow-200",
      CANCELLED: "bg-red-100 text-red-700 border-red-200",
      COMPLETED: "bg-blue-100 text-blue-700 border-blue-200",
    };
    return colors[status] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  // Filter by createdAt
  const filterByDate = (createdAt) => {
    if (!createdAt) return true;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const createdDate = new Date(createdAt);
    createdDate.setHours(0, 0, 0, 0);

    switch (activeDateFilter) {
      case "all":
        return true;
      case "today":
        return createdDate.getTime() === today.getTime();
      case "yesterday": {
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        return createdDate.getTime() === yesterday.getTime();
      }
      case "last7days": {
        const last7Days = new Date(today);
        last7Days.setDate(last7Days.getDate() - 7);
        return createdDate >= last7Days && createdDate <= today;
      }
      case "thisMonth": {
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        return createdDate >= firstDayOfMonth && createdDate <= today;
      }
      case "custom": {
        if (!customDate) return true;
        const customDateObj = new Date(customDate);
        customDateObj.setHours(0, 0, 0, 0);
        return createdDate.getTime() === customDateObj.getTime();
      }
      default:
        return true;
    }
  };

  const filtered = bookings.filter((o) => {
    const matchesStatus = activeStatusFilter === "All" || o.bookingStatus === activeStatusFilter;

    const matchesQuery =
      o.expertName?.toLowerCase().includes(query.toLowerCase()) ||
      o.fullName?.toLowerCase().includes(query.toLowerCase()) ||
      o.bookingId?.toString().includes(query) ||
      o.email?.toLowerCase().includes(query.toLowerCase());

    const matchesDate = filterByDate(o.createdAt);

    return matchesStatus && matchesQuery && matchesDate;
  });

  const totalBookings = bookings.length;
  const totalSpend = bookings
    .filter((o) => o.bookingStatus === "CONFIRMED" || o.bookingStatus === "COMPLETED")
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const getStatusLabel = () => {
    const found = statusFilters.find(f => f.id === activeStatusFilter);
    return found ? found.label : "All Status";
  };

  const getDateLabel = () => {
    const found = dateFilters.find(f => f.id === activeDateFilter);
    return found ? found.label : "All Dates";
  };

  const handleCustomDateApply = () => {
    setShowCustomDatePopup(false);
    setShowDateDropdown(false);
  };

  // Format time for display
  const formatTime = (timeString) => {
    if (!timeString) return "N/A";
    return timeString.substring(0, 5);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <span className="ml-3 text-gray-600">Loading expert bookings...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Expert Bookings</h1>
        <p className="text-gray-600 mt-1 mb-6">
          Track your expert consultations and their status.
        </p>
        <div className="h-40 flex items-center justify-center text-red-500 border border-red-200 bg-red-50 rounded-2xl">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-gray-900">Expert Bookings</h1>
      <p className="text-gray-600 mt-1 mb-6">
        Track your expert consultations and their status.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold text-gray-400 tracking-wide mb-2">TOTAL BOOKINGS</p>
          <p className="text-2xl font-extrabold text-gray-900">{totalBookings}</p>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold text-gray-400 tracking-wide mb-2">ACTIVE BOOKINGS</p>
          <p className="text-2xl font-extrabold text-blue-600">
            {bookings.filter(o => o.bookingStatus === "CONFIRMED" || o.bookingStatus === "PENDING").length}
          </p>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold text-gray-400 tracking-wide mb-2">TOTAL SPEND</p>
          <p className="text-2xl font-extrabold text-gray-900">
            ₹{totalSpend.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 mb-6">
        <div className="flex flex-wrap items-center gap-3" style={{ display: "flex", justifyContent: "space-between" }}>
          {/* Search */}
          <div className="flex-1 min-w-[160px] max-w-[280px] flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search expert"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            {/* Status Dropdown */}
            <div className="relative" ref={statusRef}>
              <button
                onClick={() => {
                  setShowStatusDropdown(!showStatusDropdown);
                  if (showDateDropdown) setShowDateDropdown(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-indigo-300 transition whitespace-nowrap"
              >
                {getStatusLabel()}
                <ChevronDown className={`w-4 h-4 transition-transform ${showStatusDropdown ? "rotate-180" : ""}`} />
              </button>
              {showStatusDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                  {statusFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => {
                        setActiveStatusFilter(filter.id);
                        setShowStatusDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition ${activeStatusFilter === filter.id ? "bg-indigo-50 text-indigo-600" : "text-gray-700"
                        }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Date Dropdown */}
            <div className="relative" ref={dateRef}>
              <button
                onClick={() => {
                  setShowDateDropdown(!showDateDropdown);
                  if (showStatusDropdown) setShowStatusDropdown(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-indigo-300 transition whitespace-nowrap"
              >
                <CalendarIcon className="w-4 h-4" />
                {getDateLabel()}
                <ChevronDown className={`w-4 h-4 transition-transform ${showDateDropdown ? "rotate-180" : ""}`} />
              </button>
              {showDateDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                  {dateFilters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => {
                        if (filter.id === "custom") {
                          setShowCustomDatePopup(true);
                          setShowDateDropdown(false);
                          return;
                        }
                        setActiveDateFilter(filter.id);
                        setCustomDate("");
                        setShowDateDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition ${activeDateFilter === filter.id ? "bg-indigo-50 text-indigo-600" : "text-gray-700"
                        }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Date Popup */}
      {showCustomDatePopup && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div ref={customDateRef} className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Select Date</h3>
              <button
                onClick={() => setShowCustomDatePopup(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              type="date"
              value={customDate}
              onChange={(e) => setCustomDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowCustomDatePopup(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (customDate) {
                    setActiveDateFilter("custom");
                    handleCustomDateApply();
                  }
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      {filtered.length > 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-auto">
          <table className="w-full text-sm">
            <thead style={{ backgroundColor: "#f9fbfe" }}>
              <tr className="border-b border-gray-100 text-left text-xs font-semibold text-gray-400 tracking-wide">
                <th className="px-5 py-3">Expert</th>
                {/* <th className="px-5 py-3">Booking ID</th> */}
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Time</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((booking) => (
                <tr
                  key={booking.bookingId}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center">
                        {booking.expertName?.charAt(0).toUpperCase() || "E"}
                      </div>
                      <span className="font-medium text-gray-900">{booking.expertName || "N/A"}</span>
                    </div>
                  </td>
                  {/* <td className="px-5 py-4">
                    <span className="text-xs font-mono text-gray-500">#{booking.bookingId}</span>
                  </td> */}
                  <td className="px-5 py-4 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {formatDate(booking.bookingDate)}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {formatTime(booking.bookingTime)}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    {booking.durationMinutes || 0} min
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-indigo-600">
                      ₹{booking.totalAmount?.toLocaleString("en-IN") || booking.consultationFee?.toLocaleString("en-IN") || 0}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${getStatusColor(booking.bookingStatus)}`}
                    >
                      {booking.bookingStatus || "Unknown"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-40 flex items-center justify-center text-gray-400 border border-dashed border-gray-200 rounded-2xl">
          No expert bookings match your filters.
        </div>
      )}
    </div>
  );
}