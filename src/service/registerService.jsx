// src/service/registerService.js
import { MAIN_API } from "../config/api";

const registerService = {
  getVendorRegistration: async (vendorId) => {
    try {
      const endpoint = `${MAIN_API}/vendor/${vendorId}/registration`;
      
      console.log('Fetching vendor registration from:', endpoint);

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      console.log('Vendor registration response:', data);
      return data;
    } catch (error) {
      console.error('Error fetching vendor registration:', error);
      throw { success: false, message: error.message || 'Failed to fetch registration details. Please try again.' };
    }
  },

  // ✅ Helper to get MIME type from file extension
  getMimeType: (fileName) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const mimeMap = {
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'webp': 'image/webp',
      'pdf': 'application/pdf'
    };
    return mimeMap[ext] || 'image/jpeg';
  },

  createVendorRegistration: async (vendorId, registrationData, files) => {
    try {
      const endpoint = `${MAIN_API}/vendor/${vendorId}/registration`;
      
      console.log('Creating vendor registration at:', endpoint);
      console.log('Registration data:', registrationData);

      const formData = new FormData();
      
      // Add registration as JSON string
      const registrationJson = JSON.stringify(registrationData);
      formData.append('registration', registrationJson);
      console.log('Registration JSON:', registrationJson);

      // ✅ Helper to append file with correct type
      const appendFile = (key, file) => {
        if (!file) return;
        
        // ✅ Force correct MIME type from extension
        const mimeType = registerService.getMimeType(file.name);
        const fileWithType = new File([file], file.name, { type: mimeType });
        formData.append(key, fileWithType);
        console.log(`Added ${key}: ${file.name} (${mimeType}) - original type was: ${file.type}`);
      };

      // Append all files
      appendFile('aadharFrontImage', files?.aadharFrontImage);
      appendFile('aadharBackImage', files?.aadharBackImage);
      appendFile('panImage', files?.panImage);
      appendFile('gstImage', files?.gstImage);

      // ✅ Let browser set Content-Type automatically
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      console.log('Registration response:', data);
      return data;
    } catch (error) {
      console.error('Error creating vendor registration:', error);
      throw { success: false, message: error.message || 'Failed to create registration. Please try again.' };
    }
  },
};

export default registerService;