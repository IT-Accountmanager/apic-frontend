import { useEffect, useMemo, useState } from "react";
import {
    Search,
    Star,
    Clock,
    Mail,
    Phone,
    IndianRupee,
    CalendarClock,
    History,
    XCircle,
    CheckCircle2,
    Ban,
    Loader2,
    AlertCircle,
    CalendarDays,
} from "lucide-react";
import { getExpertBookings } from "../service/courseService.jsx";

// Change this if expertId should come from auth/context instead of being fixed.
const EXPERT_ID = 2;

// Statuses that belong in the "Order History" tab; everything else (CONFIRMED,
// PENDING, etc.) is treated as an upcoming booking.
const HISTORY_STATUSES = new Set(["COMPLETED", "CANCELLED", "REJECTED"]);

const STATUS_STYLES = {
    confirmed: "bg-indigo-50 text-indigo-700",
    pending: "bg-amber-50 text-amber-700",
    completed: "bg-emerald-50 text-emerald-700",
    cancelled: "bg-rose-50 text-rose-600",
    rejected: "bg-rose-50 text-rose-600",
};

function StatusBadge({ status }) {
    const key = (status || "").toLowerCase();
    const label = status ? status.charAt(0) + status.slice(1).toLowerCase() : "Unknown";
    return (
        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[key] || "bg-slate-100 text-slate-600"}`}>
            {key === "completed" && <CheckCircle2 className="h-3 w-3" />}
            {(key === "cancelled" || key === "rejected") && <XCircle className="h-3 w-3" />}
            {(key === "confirmed" || key === "pending") && <Clock className="h-3 w-3" />}
            {label}
        </span>
    );
}

function getInitials(name) {
    const parts = (name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "??";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(isoDate) {
    if (!isoDate) return "—";
    return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

// "12:01:00" -> Date object anchored to isoDate, for formatting / arithmetic.
function toDateTime(isoDate, timeStr) {
    if (!isoDate || !timeStr) return null;
    const [h = "0", m = "0", s = "0"] = timeStr.split(":");
    const d = new Date(`${isoDate}T00:00:00`);
    d.setHours(Number(h), Number(m), Number(s) || 0, 0);
    return d;
}

function formatTimeRange(isoDate, timeStr, durationMinutes) {
    const start = toDateTime(isoDate, timeStr);
    if (!start) return "—";
    const fmt = (d) => d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
    if (!durationMinutes) return fmt(start);
    const end = new Date(start.getTime() + durationMinutes * 60000);
    return `${fmt(start)} - ${fmt(end)}`;
}

// ---------------------------------------------------------------------------
// Map an API booking record -> the flat shape the UI works with.
// ---------------------------------------------------------------------------
function normalizeBooking(b) {
    const status = (b.bookingStatus || "").toUpperCase();
    return {
        id: b.bookingId,
        userId: b.userId,
        expertId: b.expertId,
        expertName: b.expertName,
        customerName: b.fullName,
        initials: getInitials(b.fullName),
        email: b.email,
        phone: b.phone,
        date: b.bookingDate,
        timeLabel: formatTimeRange(b.bookingDate, b.bookingTime, b.durationMinutes),
        durationMinutes: b.durationMinutes,
        message: b.message,
        consultationFee: Number(b.consultationFee) || 0,
        price: Number(b.totalAmount ?? b.consultationFee) || 0,
        status: status.toLowerCase(),
        rawStatus: status,
        paymentStatus: b.paymentStatus,
        createdAt: b.createdAt,
        updatedAt: b.updatedAt,
        bucket: HISTORY_STATUSES.has(status) ? "history" : "upcoming",
    };
}

// ---------------------------------------------------------------------------
// Date-filter helpers — all comparisons work directly on "YYYY-MM-DD"
// strings since ISO dates sort/compare lexicographically.
// ---------------------------------------------------------------------------
function todayStr() {
    return new Date().toISOString().slice(0, 10);
}
function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().slice(0, 10);
}

function DateFilterBar({ dateFilter, setDateFilter, customFrom, setCustomFrom, customTo, setCustomTo }) {
    const options = [
        { key: "all", label: "All dates" },
        { key: "today", label: "Today" },
        { key: "yesterday", label: "Yesterday" },
        { key: "custom", label: "Custom range" },
    ];

    return (
        <div className="flex flex-wrap items-center gap-2">
            <CalendarDays className="h-4 w-4 text-slate-400 shrink-0" />
            {options.map((o) => (
                <button
                    key={o.key}
                    onClick={() => setDateFilter(o.key)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${dateFilter === o.key
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "border-slate-200 text-slate-600 hover:border-indigo-300"
                        }`}
                >
                    {o.label}
                </button>
            ))}

            {dateFilter === "custom" && (
                <div className="flex items-center gap-2">
                    <input
                        type="date"
                        value={customFrom}
                        onChange={(e) => setCustomFrom(e.target.value)}
                        className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                    <span className="text-xs text-slate-400">to</span>
                    <input
                        type="date"
                        value={customTo}
                        onChange={(e) => setCustomTo(e.target.value)}
                        className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>
            )}
        </div>
    );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function BookingsPage() {
    const [tab, setTab] = useState("upcoming"); // "upcoming" | "history"
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    // Date filter — shared across both tabs
    const [dateFilter, setDateFilter] = useState("all"); // all | today | yesterday | custom
    const [customFrom, setCustomFrom] = useState("");
    const [customTo, setCustomTo] = useState("");

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(null);

    const loadBookings = async () => {
        try {
            setLoading(true);
            setLoadError(null);
            const response = await getExpertBookings(EXPERT_ID);
            const list = Array.isArray(response) ? response : response?.data || [];
            setBookings(list.map(normalizeBooking));
        } catch (err) {
            console.error("Failed to fetch bookings:", err);
            setLoadError(err.message || "Failed to load bookings. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, []);

    const upcoming = useMemo(() => bookings.filter((b) => b.bucket === "upcoming"), [bookings]);
    const history = useMemo(() => bookings.filter((b) => b.bucket === "history"), [bookings]);

    // Applies search + date filter to a list of normalized bookings.
    const applyCommonFilters = (rows) =>
        rows.filter((b) => {
            const matchesSearch =
                (b.customerName || "").toLowerCase().includes(search.toLowerCase()) ||
                (b.expertName || "").toLowerCase().includes(search.toLowerCase()) ||
                (b.email || "").toLowerCase().includes(search.toLowerCase());

            let matchesDate = true;
            if (dateFilter === "today") {
                matchesDate = b.date === todayStr();
            } else if (dateFilter === "yesterday") {
                matchesDate = b.date === yesterdayStr();
            } else if (dateFilter === "custom") {
                if (customFrom && b.date < customFrom) matchesDate = false;
                if (customTo && b.date > customTo) matchesDate = false;
            }

            return matchesSearch && matchesDate;
        });

    const filteredUpcoming = useMemo(() => applyCommonFilters(upcoming), [upcoming, search, dateFilter, customFrom, customTo]);

    const filteredHistory = useMemo(() => {
        let rows = applyCommonFilters(history);
        if (statusFilter !== "All") {
            rows = rows.filter((h) => h.status === statusFilter.toLowerCase());
        }
        return rows;
    }, [history, search, dateFilter, customFrom, customTo, statusFilter]);

    // Local-only cancel — no cancel/update endpoint was provided. Swap this
    // for a real API call (see updateBookingStatus in bookingService.jsx)
    // once one exists, then call loadBookings() to refresh from the server.
    const cancelBooking = (id) => {
        setBookings((prev) =>
            prev.map((b) => (b.id === id ? { ...b, status: "cancelled", rawStatus: "CANCELLED", bucket: "history" } : b))
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 p-3 sm:p-5">
            <div className="mx-auto max-w-5xl">
                {/* Tabs + search */}
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setTab("upcoming")}
                            disabled={loading}
                            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${tab === "upcoming"
                                ? "border-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
                                : "border-slate-200 bg-white text-slate-500 hover:text-slate-800"
                                }`}
                        >
                            <CalendarClock className="h-4 w-4" />
                            Bookings
                            <span className={`rounded-full px-1.5 text-xs ${tab === "upcoming" ? "bg-white/20" : "bg-slate-100"}`}>
                                {upcoming.length}
                            </span>
                        </button>
                        <button
                            onClick={() => setTab("history")}
                            disabled={loading}
                            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${tab === "history"
                                ? "border-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
                                : "border-slate-200 bg-white text-slate-500 hover:text-slate-800"
                                }`}
                        >
                            <History className="h-4 w-4" />
                            Order History
                            <span className={`rounded-full px-1.5 text-xs ${tab === "history" ? "bg-white/20" : "bg-slate-100"}`}>
                                {history.length}
                            </span>
                        </button>
                    </div>

                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search customer, expert, email..."
                                disabled={loading}
                                className="w-56 rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
                            />
                        </div>
                        {tab === "history" && (
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                disabled={loading}
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
                            >
                                <option value="All">All statuses</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                                <option value="Rejected">Rejected</option>
                            </select>
                        )}
                    </div>
                </div>

                {/* Date filters */}
                <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3">
                    <DateFilterBar
                        dateFilter={dateFilter}
                        setDateFilter={setDateFilter}
                        customFrom={customFrom}
                        setCustomFrom={setCustomFrom}
                        customTo={customTo}
                        setCustomTo={setCustomTo}
                    />
                </div>

                {loadError && (
                    <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                        <AlertCircle size={20} />
                        <span>{loadError}</span>
                    </div>
                )}

                {/* Upcoming bookings table */}
                {tab === "upcoming" && (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100 bg-slate-50/80 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Date & Time</th>
                                        <th className="px-4 py-3">Contact</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Loader2 size={18} className="animate-spin" />
                                                    Loading bookings...
                                                </div>
                                            </td>
                                        </tr>
                                    )}

                                    {!loading &&
                                        filteredUpcoming.map((b) => (
                                            <tr key={b.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-semibold text-white">
                                                            {b.initials}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-slate-900">{b.customerName}</p>
                                                            <p className="text-xs text-slate-400">{b.expertName}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-slate-600">
                                                    <p>{formatDate(b.date)}</p>
                                                    <p className="flex items-center gap-1 text-xs text-slate-400">
                                                        <Clock className="h-3 w-3" /> {b.timeLabel}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-slate-500">
                                                    <p className="flex items-center gap-1.5">
                                                        <Mail className="h-3.5 w-3.5 text-slate-400" /> {b.email || "—"}
                                                    </p>
                                                    <p className="flex items-center gap-1.5 mt-0.5">
                                                        <Phone className="h-3.5 w-3.5 text-slate-400" /> {b.phone || "—"}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="flex items-center font-semibold text-indigo-600">
                                                        <IndianRupee className="h-3.5 w-3.5" />
                                                        {b.price.toLocaleString("en-IN")}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <StatusBadge status={b.rawStatus} />
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    <button
                                                        onClick={() => cancelBooking(b.id)}
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                                                    >
                                                        <Ban className="h-3.5 w-3.5" />
                                                        Cancel
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}

                                    {!loading && !loadError && filteredUpcoming.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">
                                                No upcoming bookings match your filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Order history table */}
                {tab === "history" && (
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-slate-100 bg-slate-50/80 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                                        <th className="px-4 py-3">Customer</th>
                                        <th className="px-4 py-3">Date & Time</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3">Payment</th>
                                        <th className="px-4 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loading && (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-12 text-center text-slate-400">
                                                <div className="flex items-center justify-center gap-2">
                                                    <Loader2 size={18} className="animate-spin" />
                                                    Loading bookings...
                                                </div>
                                            </td>
                                        </tr>
                                    )}

                                    {!loading &&
                                        filteredHistory.map((h) => (
                                            <tr key={h.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-semibold text-white">
                                                            {h.initials}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-slate-900">{h.customerName}</p>
                                                            <p className="text-xs text-slate-400">{h.expertName}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-slate-600">
                                                    <p>{formatDate(h.date)}</p>
                                                    <p className="flex items-center gap-1 text-xs text-slate-400">
                                                        <Clock className="h-3 w-3" /> {h.timeLabel}
                                                    </p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="flex items-center font-semibold text-indigo-600">
                                                        <IndianRupee className="h-3.5 w-3.5" />
                                                        {h.price.toLocaleString("en-IN")}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="text-xs text-slate-500">{h.paymentStatus || "—"}</span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <StatusBadge status={h.rawStatus} />
                                                </td>
                                            </tr>
                                        ))}

                                    {!loading && !loadError && filteredHistory.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-400">
                                                No past orders match your filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}