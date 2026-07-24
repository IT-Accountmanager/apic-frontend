// src/services/bookingService.js
import axios from "axios";

const API_BASE_URL = "http://staging.maamaas.com:8080/protohub/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (!(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error Response:", {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers,
      });
    } else {
      console.error("API Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export const bookingService = {
  /**
   * Get all bookings for a vendor
   * GET /vendor/bookings/vendor/{vendorId}
   */
  getVendorBookings: async () => {
    try {
      const vendorId = localStorage.getItem("vendorId");
      if (!vendorId) {
        throw new Error("Vendor ID not found");
      }

      console.log("Fetching bookings for vendor ID:", vendorId);
      const response = await apiClient.get(`/vendor/bookings/vendor/${vendorId}`);
      console.log("GET Bookings Response:", response.data);
      
      // Get cached bookings to preserve updated statuses
      const cached = bookingService.getCachedBookings();
      const cachedMap = {};
      if (cached) {
        cached.forEach(b => {
          if (b.bookingId) {
            cachedMap[b.bookingId] = b.bookingStatus;
          }
        });
      }
      
      // Map CONFIRMED to CREATED for status flow, but preserve cached statuses
      const mappedData = response.data.map(booking => {
        // If we have a cached status for this booking, use it
        if (cachedMap[booking.bookingId]) {
          return { ...booking, bookingStatus: cachedMap[booking.bookingId] };
        }
        
        // Otherwise map CONFIRMED to CREATED
        if (booking.bookingStatus === "CONFIRMED") {
          return { ...booking, bookingStatus: "CREATED" };
        }
        return booking;
      });
      
      // Save to localStorage for persistence
      localStorage.setItem('vendorBookings', JSON.stringify(mappedData));
      
      return mappedData;
    } catch (err) {
      console.error("Get Vendor Bookings Error:", err);
      throw err;
    }
  },

  /**
   * Get cached bookings from localStorage
   */
  getCachedBookings: () => {
    try {
      const cached = localStorage.getItem('vendorBookings');
      return cached ? JSON.parse(cached) : null;
    } catch (err) {
      console.error("Error getting cached bookings:", err);
      return null;
    }
  },

  /**
   * Get booking by ID
   * GET /vendor/bookings/{bookingId}
   */
  getBookingById: async (bookingId) => {
    try {
      const response = await apiClient.get(`/vendor/bookings/${bookingId}`);
      return response.data;
    } catch (err) {
      console.error("Get Booking By ID Error:", err);
      throw err;
    }
  },

  /**
   * Update work order status
   * PUT /vendor/status/workorder/{bookingId}
   * Body: { "status": "ACCEPTED" }
   */
  updateWorkOrderStatus: async (bookingId, status) => {
    try {
      const response = await apiClient.put(
        `/vendor/status/workorder/${bookingId}`,
        { status: status }
      );
      console.log("UPDATE Work Order Status Response:", response.data);
      
      // Update localStorage after successful update
      const cached = localStorage.getItem('vendorBookings');
      if (cached) {
        const bookings = JSON.parse(cached);
        const updatedBookings = bookings.map(b => 
          b.bookingId === bookingId ? { ...b, bookingStatus: status } : b
        );
        localStorage.setItem('vendorBookings', JSON.stringify(updatedBookings));
      }
      
      return response.data;
    } catch (err) {
      console.error("Update Work Order Status Error:", err);
      throw err;
    }
  },
};

export default bookingService;