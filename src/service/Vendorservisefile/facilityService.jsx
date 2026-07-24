




// import axios from "axios";

// const API_BASE_URL = "http://staging.maamaas.com:8080/protohub/api";

// const apiClient = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 30000,
// });

// // Request Interceptor
// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("authToken");

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     // IMPORTANT:
//     // FormData ke liye Content-Type mat set karo.
//     // Axios automatically multipart/form-data + boundary add karega.
//     if (!(config.data instanceof FormData)) {
//       config.headers["Content-Type"] = "application/json";
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response Interceptor
// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error("API Error Response:", {
//         status: error.response.status,
//         data: error.response.data,
//         headers: error.response.headers,
//       });
//     } else {
//       console.error("API Error:", error.message);
//     }

//     return Promise.reject(error);
//   }
// );

// export const facilityService = {

//   // ================= GET =================

//   getFacilities: async () => {
//     try {
//       const vendorId = localStorage.getItem("vendorId");

//       if (!vendorId) {
//         throw new Error("Vendor ID not found");
//       }

//       console.log("Vendor ID :", vendorId);

//       const response = await apiClient.get(
//         `/vendor/facilities/by/${vendorId}`
//       );

//       console.log("GET API Response :", response.data);

//       return response.data;
//     } catch (err) {
//       console.error("Get Facilities Error:", err);
//       throw err;
//     }
//   },

//   // Get Single Facility
//   getFacilityById: async (facilityId) => {
//     try {
//       const response = await apiClient.get(
//         `/vendor/facilities/${facilityId}`
//       );

//       return response.data;
//     } catch (err) {
//       console.error("Get Facility Error:", err);
//       throw err;
//     }
//   },

//   // Get Machines - CORRECTED ENDPOINT
//   getFacilityMachines: async (facilityId) => {
//     try {
//       const response = await apiClient.get(
//         `/vendor/machines?facilityId=${facilityId}`
//       );

//       console.log("GET Machines Response:", response.data);
//       return response.data;
//     } catch (err) {
//       console.error("Get Machines Error:", err);
//       throw err;
//     }
//   },

//   // ================= CREATE =================

//   createFacility: async (formData) => {
//     try {
//       console.log("===== CREATE FACILITY =====");

//       for (const [key, value] of formData.entries()) {
//         console.log(key, value);
//       }

//       const response = await apiClient.post(
//         "/vendor/facilities",
//         formData
//       );

//       console.log("CREATE FACILITY RESPONSE:", response.data);
//       return response.data;
      
//     } catch (error) {
//       console.error("Create Facility Error:", error);
//       throw error;
//     }
//   },

//   // ================= UPDATE =================

//   updateFacility: async (facilityId, formData) => {
//     try {
//       const response = await apiClient.put(
//         `/vendor/facilities/${facilityId}`,
//         formData
//       );

//       return response.data;
//     } catch (error) {
//       console.error("Update Facility Error:", error);
//       throw error;
//     }
//   },

//   // ================= DELETE =================

//   deleteFacility: async (facilityId) => {
//     try {
//       const response = await apiClient.delete(
//         `/vendor/facilities/${facilityId}`
//       );

//       return response.data;
//     } catch (error) {
//       console.error("Delete Facility Error:", error);
//       throw error;
//     }
//   },

//   // ================= ADD MACHINE TO FACILITY =================
//   // IMPORTANT: Uses multipart/form-data format
//   addMachineToFacility: async (facilityId, machineData) => {
//     try {
//       console.log("===== ADD MACHINE =====");
//       console.log("Facility ID:", facilityId);
//       console.log("Machine Data:", machineData);

//       // Create FormData for multipart request
//       const formData = new FormData();

//       // Prepare machineData object as per API specification
//       const machineDataObj = {
//         facility: {
//           id: Number(facilityId)
//         },
//         machineCode: machineData.id,
//         machineName: machineData.name,
//         categoryName: machineData.category,
//         make: machineData.make,
//         model: machineData.model || "",
//         serialNumber: machineData.serialNumber || "",
//         hourlyRate: Number(machineData.rate),
//         quantity: Number(machineData.quantity) || 1,
//         description: machineData.description || "",
//         specifications: machineData.specifications || "",
//         status: machineData.status || "AVAILABLE",
//         active: true
//       };

//       console.log("machineData object:", machineDataObj);

//       // Append machineData as JSON string
//       formData.append(
//         "machineData",
//         new Blob([JSON.stringify(machineDataObj)], {
//           type: "application/json",
//         })
//       );

//       // If there are images, append them
//       if (machineData.images && machineData.images.length > 0) {
//         machineData.images.forEach((image, index) => {
//           if (image instanceof File) {
//             formData.append("images", image);
//           }
//         });
//       }

//       console.log("===== FormData =====");
//       for (const [key, value] of formData.entries()) {
//         console.log(key, value);
//       }

//       // Send as multipart/form-data
//       const response = await apiClient.post(
//         `/vendor/machines?facilityId=${facilityId}`,
//         formData
//       );

//       console.log("ADD MACHINE RESPONSE:", response.data);
//       return response.data;
//     } catch (error) {
//       console.error("Add Machine Error:", error);
//       if (error.response) {
//         console.error("Error status:", error.response.status);
//         console.error("Error data:", error.response.data);
//         console.error("Error headers:", error.response.headers);
//       }
//       throw error;
//     }
//   },

//   // ================= UPDATE MACHINE =================
//   updateMachine: async (facilityId, machineId, machineData) => {
//     try {
//       // Create FormData for multipart request
//       const formData = new FormData();

//       const machineDataObj = {
//         facility: {
//           id: Number(facilityId)
//         },
//         machineCode: machineData.id,
//         machineName: machineData.name,
//         categoryName: machineData.category,
//         make: machineData.make,
//         model: machineData.model || "",
//         serialNumber: machineData.serialNumber || "",
//         hourlyRate: Number(machineData.rate),
//         quantity: Number(machineData.quantity) || 1,
//         description: machineData.description || "",
//         specifications: machineData.specifications || "",
//         status: machineData.status || "AVAILABLE",
//         active: true
//       };

//       formData.append(
//         "machineData",
//         new Blob([JSON.stringify(machineDataObj)], {
//           type: "application/json",
//         })
//       );

//       if (machineData.images && machineData.images.length > 0) {
//         machineData.images.forEach((image) => {
//           if (image instanceof File) {
//             formData.append("images", image);
//           }
//         });
//       }

//       const response = await apiClient.put(
//         `/vendor/machines/${machineId}?facilityId=${facilityId}`,
//         formData
//       );

//       return response.data;
//     } catch (error) {
//       console.error("Update Machine Error:", error);
//       throw error;
//     }
//   },

//   // ================= DELETE MACHINE =================
//   deleteMachine: async (facilityId, machineId) => {
//     try {
//       const response = await apiClient.delete(
//         `/vendor/machines/${machineId}?facilityId=${facilityId}`
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Delete Machine Error:", error);
//       throw error;
//     }
//   },
// };

// export default facilityService;




// services/facilityService.js
import axios from "axios";

const API_BASE_URL = "http://staging.maamaas.com:8080/protohub/api";


export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  
  // If it's an object with url property
  if (typeof imagePath === 'object' && imagePath.url) {
    imagePath = imagePath.url;
  }
  
  // If it's already a full URL, return as is
  if (typeof imagePath === 'string' && 
      (imagePath.startsWith('http://') || imagePath.startsWith('https://'))) {
    return imagePath;
  }
  
  // Otherwise prepend the base URL
  return `${API_BASE_URL}${imagePath}`;
};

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

    // FormData ke liye Content-Type mat set karo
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

export const facilityService = {

  // ================= GET METHODS =================

  /**
   * Get all facilities by vendor ID
   * GET /vendor/facilities/by/{vendorId}
   */
  getFacilities: async () => {
    try {
      const vendorId = localStorage.getItem("vendorId");
      if (!vendorId) {
        throw new Error("Vendor ID not found");
      }

      console.log("Vendor ID:", vendorId);
      const response = await apiClient.get(`/vendor/facilities/vendor?vendorId=${vendorId}`);
      console.log("GET Facilities Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("Get Facilities Error:", err);
      throw err;
    }
  },

  /**
   * Get single facility by ID
   * GET /vendor/facilities/{facilityId}
   */
  getFacilityById: async (facilityId) => {
    try {
      const response = await apiClient.get(`/vendor/facilities/${facilityId}`);
      return response.data;
    } catch (err) {
      console.error("Get Facility Error:", err);
      throw err;
    }
  },

  /**
   * Get machines for a facility
   * GET /vendor/machines?facilityId={facilityId}
   */
  getFacilityMachines: async (facilityId) => {
    try {
      const response = await apiClient.get(`/vendor/machines?facilityId=${facilityId}`);
      console.log("GET Machines Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("Get Machines Error:", err);
      throw err;
    }
  },

  /**
   * Get single machine by ID
   * GET /vendor/machines/{machineId}
   */
  getMachineById: async (machineId) => {
    try {
      const response = await apiClient.get(`/vendor/machines/${machineId}`);
      return response.data;
    } catch (err) {
      console.error("Get Machine Error:", err);
      throw err;
    }
  },

  // ================= CREATE METHODS =================

  /**
   * Create new facility with multipart/form-data
   * POST /vendor/facilities
   */
  createFacility: async (formData) => {
    try {
      console.log("===== CREATE FACILITY =====");
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await apiClient.post("/vendor/facilities", formData);
      console.log("CREATE FACILITY RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Create Facility Error:", error);
      throw error;
    }
  },

  /**
   * Add machine to facility with image support
   * POST /vendor/machines?facilityId={facilityId}
   */
  addMachineToFacility: async (facilityId, machineData) => {
    try {
      console.log("===== ADD MACHINE =====");
      console.log("Facility ID:", facilityId);
      console.log("Machine Data:", machineData);

      const formData = new FormData();

      const machineDataObj = {
        facility: {
          id: Number(facilityId)
        },
        machineCode: machineData.id,
        machineName: machineData.name,
        categoryName: machineData.category,
        make: machineData.make,
        model: machineData.model || "",
        serialNumber: machineData.serialNumber || "",
        hourlyRate: Number(machineData.rate),
        quantity: Number(machineData.quantity) || 1,
        description: machineData.description || "",
        specifications: machineData.specifications || "",
        status: machineData.status || "AVAILABLE",
        active: true
      };

      console.log("machineData object:", machineDataObj);

      formData.append(
        "machineData",
        new Blob([JSON.stringify(machineDataObj)], {
          type: "application/json",
        })
      );

      if (machineData.images && machineData.images.length > 0) {
        machineData.images.forEach((image) => {
          if (image instanceof File) {
            formData.append("images", image);
          }
        });
      }

      console.log("===== FormData =====");
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await apiClient.post(
        `/vendor/machines?facilityId=${facilityId}`,
        formData
      );

      console.log("ADD MACHINE RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Add Machine Error:", error);
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
      }
      throw error;
    }
  },

  // ================= UPDATE METHODS =================

  /**
   * Update existing facility with multipart/form-data
   * PUT /vendor/facilities/edit/{facilityId}
   */
  updateFacility: async (facilityId, formData) => {
    try {
      console.log(`===== UPDATE FACILITY ID: ${facilityId} =====`);
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await apiClient.put(
        `/vendor/facilities/edit/${facilityId}`,
        formData
      );

      console.log("UPDATE FACILITY RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Update Facility Error:", error);
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
      }
      throw error;
    }
  },

  /**
   * Update machine with image support
   * PUT /vendor/machines/{machineId}?facilityId={facilityId}
   */
  updateMachine: async (facilityId, machineId, machineData) => {
    try {
      console.log(`===== UPDATE MACHINE ID: ${machineId} =====`);
      console.log("Facility ID:", facilityId);
      
      const formData = new FormData();

      const machineDataObj = {
        facility: {
          id: Number(facilityId)
        },
        machineCode: machineData.id || machineData.machineCode,
        machineName: machineData.name || machineData.machineName,
        categoryName: machineData.category || machineData.categoryName,
        make: machineData.make || "",
        model: machineData.model || "",
        serialNumber: machineData.serialNumber || "",
        hourlyRate: Number(machineData.rate || machineData.hourlyRate || 0),
        quantity: Number(machineData.quantity || 1),
        description: machineData.description || "",
        specifications: machineData.specifications || "",
        status: machineData.status || "AVAILABLE",
        active: true
      };

      console.log("Machine Data Object:", machineDataObj);

      formData.append(
        "machineData",
        new Blob([JSON.stringify(machineDataObj)], {
          type: "application/json",
        })
      );

      if (machineData.images && machineData.images.length > 0) {
        console.log(`Appending ${machineData.images.length} images`);
        machineData.images.forEach((image, index) => {
          if (image instanceof File) {
            console.log(`Image ${index + 1}: ${image.name} (${image.size} bytes)`);
            formData.append("images", image);
          }
        });
      }

      console.log("===== FormData Contents =====");
      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          console.log(`${key}: ${value.name} (${value.size} bytes, ${value.type})`);
        } else if (value instanceof Blob) {
          console.log(`${key}: Blob (${value.size} bytes)`);
        } else {
          console.log(`${key}: ${value}`);
        }
      }

      const response = await apiClient.put(
        `/vendor/machines/${machineId}?facilityId=${facilityId}`,
        formData
      );
      
      console.log("UPDATE MACHINE RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Update Machine Error:", error);
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
      }
      throw error;
    }
  },

  // ================= DELETE METHODS =================

  /**
   * Delete facility
   * DELETE /vendor/facilities/delete/{facilityId}
   */
  deleteFacility: async (facilityId) => {
    try {
      console.log(`===== DELETE FACILITY ID: ${facilityId} =====`);
      const response = await apiClient.delete(`/vendor/facilities/delete/${facilityId}`);
      console.log("DELETE FACILITY RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Delete Facility Error:", error);
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
      }
      throw error;
    }
  },

  /**
   * Delete machine
   * DELETE /vendor/machines/{machineId}?facilityId={facilityId}
   */
  deleteMachine: async (facilityId, machineId) => {
    try {
      console.log(`===== DELETE MACHINE ID: ${machineId} =====`);
      const response = await apiClient.delete(
        `/vendor/machines/${machineId}?facilityId=${facilityId}`
      );
      console.log("DELETE MACHINE RESPONSE:", response.data);
      return response.data;
    } catch (error) {
      console.error("Delete Machine Error:", error);
      if (error.response) {
        console.error("Error status:", error.response.status);
        console.error("Error data:", error.response.data);
      }
      throw error;
    }
  },
};

export default facilityService;