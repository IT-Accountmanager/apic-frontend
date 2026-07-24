// src/service/quotationService.js
import { MAIN_API } from "../../config/api";

const quotationService = {
  // Get quotations by enquiry ID
  getQuotationsByEnquiry: async (enquiryId) => {
    try {
      const endpoint = `${MAIN_API}/vendor/quotations/enquiry/${enquiryId}`;
      
      console.log('Fetching quotations from:', endpoint);

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('Quotations response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching quotations:', error);
      throw { success: false, message: error.message || 'Failed to fetch quotations. Please try again.' };
    }
  },
};

export default quotationService;