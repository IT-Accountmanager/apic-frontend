// src/service/expertService.js
import { MAIN_API } from "../../config/api";

const expertService = {
  // Get all expert courses
  getExpertCourses: async () => {
    try {
      const endpoint = `${MAIN_API}/expert/courses`;

      console.log('Fetching expert courses from:', endpoint);

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('Expert courses response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching expert courses:', error);
      throw { success: false, message: error.message || 'Failed to fetch expert courses. Please try again.' };
    }
  },

  // Book an expert
  bookExpert: async (bookingData) => {
    try {
      const endpoint = `${MAIN_API}/user/expert-bookings`;

      console.log('Booking expert at:', endpoint);
      console.log('Booking data:', bookingData);

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();
      console.log('Expert booking response:', data);
      return data;
    } catch (error) {
      console.error('Error booking expert:', error);
      throw { success: false, message: error.message || 'Failed to book expert. Please try again.' };
    }
  },


  getExpertBookingsByUser: async (userId) => {
    try {
      const endpoint = `${MAIN_API}/user/expert-bookings/user/${userId}`;

      console.log('Fetching expert bookings from:', endpoint);

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('Expert bookings response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching expert bookings:', error);
      throw { success: false, message: error.message || 'Failed to fetch expert bookings. Please try again.' };
    }
  },

};

export default expertService;