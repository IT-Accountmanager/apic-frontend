

import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Loader2, Info, XCircle, Mail, Lock, Eye, EyeOff, LogIn, X } from "lucide-react";
import MachineCard from "../../Users/components/modules/machines/MachineCard";
import BookingModal from "../../Users/components/modules/machines/BookingModal";
import facilityService from "../../Users/service/facilityService";
import authService from "../../service/authService";



export default function FacilityMachines({ facilityId, facilityName }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingMachine, setBookingMachine] = useState(null);
  const [showBookingPopup, setShowBookingPopup] = useState(false);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  
  // Login form states
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (facilityId) {
      fetchMachines();
    }
  }, [facilityId]);

  const fetchMachines = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await facilityService.getMachinesByFacility(facilityId);
      console.log("Facility machines response:", response);

      let machinesData = [];
      if (Array.isArray(response)) {
        machinesData = response;
      } else if (response.data && Array.isArray(response.data)) {
        machinesData = response.data;
      } else if (response.success && response.data && Array.isArray(response.data)) {
        machinesData = response.data;
      } else {
        machinesData = [];
        setError(response.message || "No machines found.");
      }
      
      setMachines(machinesData);
    } catch (err) {
      console.error("Error fetching machines:", err);
      setError(err.message || "Failed to load machines. Please try again.");
      setMachines([]);
    } finally {
      setLoading(false);
    }
  };

  // Dynamic categories from machines
  const categories = useMemo(() => {
    const uniqueCategories = new Set();
    machines.forEach(m => {
      if (m.categoryName) {
        uniqueCategories.add(m.categoryName);
      }
    });
    return ["All", ...Array.from(uniqueCategories)];
  }, [machines]);

  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return machines.filter((m) => {
      const searchFields = [
        m.machineName,
        m.name,
        m.make,
        m.categoryName,
        m.category,
        m.machineCode,
        m.id
      ];
      
      const matchesQuery =
        query.trim() === "" ||
        searchFields.some((field) =>
          field?.toLowerCase().includes(query.trim().toLowerCase())
        );
      
      const matchesCategory = category === "All" ||
        m.categoryName === category ||
        m.category === category;
      
      return matchesQuery && matchesCategory;
    });
  }, [machines, query, category]);

  const handleBook = (machine) => {
    if (machine.status !== "AVAILABLE") return;
    
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setBookingMachine(machine);
      setShowLoginPopup(true);
      return;
    }
    
    setBookingMachine(machine);
    setShowBookingPopup(true);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    try {
      const response = await authService.login(identifier, password, 'user');
      console.log("Login response:", response);

      if (response.success) {
        setShowLoginPopup(false);
        setIdentifier("");
        setPassword("");
        // Open booking popup after successful login
        if (bookingMachine) {
          setShowBookingPopup(true);
        }
      } else {
        setLoginError(response.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setLoginError(err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleBookingConfirm = (bookingData) => {
    console.log("Booking confirmed:", bookingData);
    
    const machineName = bookingData.machine || bookingData.machineName || "Machine";
    const total = bookingData.total || bookingData.totalAmount || 0;
    
    alert(`✅ Booking confirmed for ${machineName}!\nTotal: ₹${total.toLocaleString("en-IN")}`);
    setShowBookingPopup(false);
    setBookingMachine(null);
    navigate("/app/orders");
  };

  const handleDetails = (machineId) => {
    navigate(`/machine/${machineId}`);
  };

  const activeFilterCount = category !== "All" ? 1 : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <span className="ml-3 text-gray-600">Loading machines...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8 text-center">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (machines.length === 0) {
    return (
      <div className="py-12 text-center text-gray-500">
        <Info className="h-12 w-12 mx-auto text-gray-300 mb-3" />
        <p className="text-lg font-medium">No machines available at this facility</p>
        <p className="text-sm">Check back later for new machines</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-gray-900">
          Machines at {facilityName || "this facility"}
        </h3>
        <span className="text-sm text-gray-500">
          {filtered.length} of {machines.length} machines
        </span>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4" style={{display:"flex", justifyContent:"space-between"}}>
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search machines..."
              className="w-full rounded-lg border border-gray-200 pl-9 pr-3 py-2 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none"
            />
          </div>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition ${
                category === c
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {c}
            </button>
          ))}
          {activeFilterCount > 0 && (
            <span className="whitespace-nowrap rounded-full bg-indigo-100 text-indigo-700 px-3 py-1 text-xs font-medium">
              {activeFilterCount} Selected
            </span>
          )}
        </div>
      </div>

      {/* Machine Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((machine) => (
          <MachineCard
            key={machine.id}
            machine={machine}
            onBook={handleBook}
            onDetails={handleDetails}
          />
        ))}
      </div>

      {filtered.length === 0 && !loading && (
        <div className="py-12 text-center text-gray-500">
          <Info className="h-10 w-10 mx-auto text-gray-300 mb-2" />
          <p>No machines match your search.</p>
          <button
            onClick={() => { setQuery(""); setCategory("All"); }}
            className="mt-2 text-indigo-600 font-semibold text-sm hover:text-indigo-700"
          >
            Clear all filters →
          </button>
        </div>
      )}

      {/* Booking Popup */}
      {showBookingPopup && bookingMachine && (
        <BookingModal
          machine={bookingMachine}
          facilityName={bookingMachine.facilityName || facilityName}
          onClose={() => { setShowBookingPopup(false); setBookingMachine(null); }}
          onConfirm={handleBookingConfirm}
        />
      )}

      {/* Login Popup - Built-in */}
      {showLoginPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button 
              onClick={() => { setShowLoginPopup(false); setBookingMachine(null); }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                <p className="text-sm text-gray-500 mt-1">Sign in to book machines</p>
              </div>

              {loginError && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Email or Phone Number
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
                    placeholder="innovator@apic.in or +91 98xxxxxx23"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition pr-10"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-gray-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    Remember me
                  </label>
                  <a href="#" className="text-indigo-600 font-medium hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/70 transition-all hover:scale-[1.01] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loginLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>
              </form>

              <p className="text-center text-sm text-gray-600 mt-6">
                Don't have an account?{" "}
                <a href="/register" className="text-indigo-600 font-semibold hover:underline">
                  Sign up now
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}