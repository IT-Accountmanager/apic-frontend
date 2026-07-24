

// Facilities.jsx - Complete Working Version
import { useState, useEffect, useRef } from "react";
import { 
  Search, 
  ChevronDown, 
  RotateCcw, 
  Plus, 
  Pencil, 
  Trash2, 
  X, 
  Building2,
  MapPin,
  Users,
  Cpu,
  CheckCircle,
  ChevronUp,
  Loader2,
  AlertCircle,
  Check,
  ImageIcon,
  RefreshCw
} from "lucide-react";
import { facilityService } from "../service/Vendorservisefile/facilityService.jsx";
import {  getImageUrl } from '../service/Vendorservisefile/facilityService';
// At the top of FacilitiesManagement.jsx, before your component
const API_BASE_URL = "http://staging.maamaas.com:8080/protohub/api";

const STATUS_STYLES = {
  AVAILABLE: "bg-emerald-50 text-emerald-600",
  RUNNING: "bg-blue-50 text-blue-600",
  MAINTENANCE: "bg-pink-50 text-pink-600",
  BOOKED: "bg-amber-50 text-amber-600",
  BUSY: "bg-amber-50 text-amber-600",
  "BY APPOINTMENT": "bg-blue-50 text-blue-600",
  Available: "bg-emerald-50 text-emerald-600",
  Running: "bg-blue-50 text-blue-600",
  Maintenance: "bg-pink-50 text-pink-600",
  Booked: "bg-amber-50 text-amber-600",
  Busy: "bg-amber-50 text-amber-600",
  "By Appointment": "bg-blue-50 text-blue-600",
};

const EMPTY_FORM = {
  facilityName: "",
  city: "",
  district: "",
  facilityType: "",
  state: "",
  address: "",
  latitude: "",
  longitude: "",
  description: "",
  technologies: [],
  machineTypes: [],
  processes: [],
  industries: [],
  materials: [],
  certifications: [],
  availability: "",
  verified: false,
  totalMachines: "",
  totalExperts: "",
  coverImage: null,
  coverImagePreview: null
};

const EMPTY_MACHINE = {
  id: "",
  name: "",
  category: "",
  centre: "",
  make: "",
  model: "",
  serialNumber: "",
  rate: "",
  quantity: 1,
  status: "AVAILABLE",
  description: "",
  specifications: ""
};

export default function Facilities() {
  const VENDOR_ID = Number(localStorage.getItem("vendorId"));
  const fileInputRef = useRef(null);
  const machineFileInputRef = useRef(null);
  
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [search, setSearch] = useState("");
  const [facilityType, setFacilityType] = useState("All Types");
  const [district, setDistrict] = useState("All Districts");
  const [showModal, setShowModal] = useState(false);
  const [showMachineModal, setShowMachineModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingMachineFacilityId, setEditingMachineFacilityId] = useState(null);
  const [editingMachineId, setEditingMachineId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [machineForm, setMachineForm] = useState(EMPTY_MACHINE);
  const [expandedFacilities, setExpandedFacilities] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [machineImages, setMachineImages] = useState([]);
  
  const [facilityTypes, setFacilityTypes] = useState([]);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetchFacilities();
  }, []);

  // ========== FETCH FACILITIES ==========
  const fetchFacilities = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await facilityService.getFacilities();
      console.log("API Response:", response);

      let facilitiesData = [];

      if (Array.isArray(response)) {
        facilitiesData = response;
      } else if (Array.isArray(response?.data)) {
        facilitiesData = response.data;
      } else if (Array.isArray(response?.content)) {
        facilitiesData = response.content;
      } else if (Array.isArray(response?.facilities)) {
        facilitiesData = response.facilities;
      } else if (response?.id) {
        facilitiesData = [response];
      } else {
        facilitiesData = [];
      }

      console.log("Facilities Data:", facilitiesData);

      // Transform facilities data and fetch machines for each facility
      const transformedData = await Promise.all(
        facilitiesData.map(async (item) => {
          let machines = [];
          
          try {
            const machinesResponse = await facilityService.getFacilityMachines(item.id);
            console.log(`Machines for facility ${item.id}:`, machinesResponse);
            
            if (Array.isArray(machinesResponse)) {
              machines = machinesResponse;
            } else if (Array.isArray(machinesResponse?.data)) {
              machines = machinesResponse.data;
            } else if (Array.isArray(machinesResponse?.content)) {
              machines = machinesResponse.content;
            } else if (machinesResponse?.length !== undefined) {
              machines = Object.values(machinesResponse);
            }
            
            machines = machines.map(m => ({
              id: m.machineCode || m.id,
              name: m.machineName || m.name,
              category: m.categoryName || m.category,
              centre: m.centre,
              make: m.make,
              model: m.model,
              serialNumber: m.serialNumber,
              rate: m.hourlyRate || m.rate || 0,
              quantity: m.quantity || 1,
              status: m.status || "AVAILABLE",
              description: m.description,
              specifications: m.specifications,
              active: m.active
            }));
          } catch (machineErr) {
            console.error(`Error fetching machines for facility ${item.id}:`, machineErr);
            machines = [];
          }

          return {
            id: item.id,
            facilityName: item.facilityName || "",
            city: item.city || "",
            state: item.state || "",
            address: item.address || "",
            district: item.district || "",
            facilityType: item.facilityType || "",
            coverImage: item.coverImage || "",
            technologies: item.technologies || [],
            machineTypes: item.machineTypes || [],
            processes: item.processes || [],
            industries: item.industries || [],
            materials: item.materials || [],
            certifications: item.certifications || [],
            availability: item.availability || "",
            verified: item.verified || false,
            totalMachines: item.totalMachines || machines.length || 0,
            totalExperts: item.totalExperts || 0,
            rating: item.rating || 0,
            utilizationPercentage: item.utilizationPercentage || 0,
            latitude: item.latitude || 0,
            longitude: item.longitude || 0,
            description: item.description || "",
            active: item.active,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt,
            vendor: item.vendor,
            machines: machines
          };
        })
      );

      console.log("Final Facilities with Machines:", transformedData);
      setFacilities(transformedData);

      setFacilityTypes([
        ...new Set(
          transformedData
            .map((x) => x.facilityType)
            .filter(Boolean)
        ),
      ]);

      setDistricts([
        ...new Set(
          transformedData
            .map((x) => x.district)
            .filter(Boolean)
        ),
      ]);
    } catch (err) {
      console.error(err);
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load facilities."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========== FILTER FACILITIES ==========
  const filteredFacilities = facilities.filter((facility) => {
    const matchesSearch =
      facility.facilityName?.toLowerCase().includes(search.toLowerCase()) ||
      facility.city?.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      facilityType === "All Types" ||
      facility.facilityType === facilityType;

    const matchesDistrict =
      district === "All Districts" ||
      facility.district === district;

    return matchesSearch && matchesType && matchesDistrict;
  });

  const handleReset = () => {
    setSearch("");
    setFacilityType("All Types");
    setDistrict("All Districts");
  };

  const toggleExpand = (facilityId) => {
    setExpandedFacilities(prev => ({
      ...prev,
      [facilityId]: !prev[facilityId]
    }));
  };

  // ========== IMAGE HANDLERS ==========
  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a valid image file (JPEG, PNG, GIF, WEBP)');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({
          ...prev,
          coverImage: file,
          coverImagePreview: reader.result
        }));
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setForm(prev => ({
      ...prev,
      coverImage: null,
      coverImagePreview: null
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ========== MACHINE IMAGE HANDLERS ==========
  const handleMachineImageClick = () => {
    machineFileInputRef.current?.click();
  };

  const handleMachineImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const validFiles = files.filter(file => {
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
        if (!validTypes.includes(file.type)) {
          setError(`Invalid file type: ${file.name}`);
          return false;
        }
        if (file.size > 5 * 1024 * 1024) {
          setError(`File too large: ${file.name} (max 5MB)`);
          return false;
        }
        return true;
      });
      
      setMachineImages(prev => [...prev, ...validFiles]);
      setError(null);
    }
  };

  const removeMachineImage = (index) => {
    setMachineImages(prev => prev.filter((_, i) => i !== index));
  };

  // ========== FACILITY CRUD ==========
  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, coverImage: null, coverImagePreview: null });
    setShowModal(true);
    setError(null);
    setSuccessMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const openEditModal = (facility) => {
    setEditingId(facility.id);
    setForm({ 
      ...facility, 
      totalMachines: String(facility.totalMachines), 
      totalExperts: String(facility.totalExperts),
      coverImage: null,
      coverImagePreview: facility.coverImage
    });
    setShowModal(true);
    setError(null);
    setSuccessMessage(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError(null);
    setSuccessMessage(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this facility?")) {
      try {
        setSubmitting(true);
        await facilityService.deleteFacility(id);
        await fetchFacilities();
        setSuccessMessage("Facility deleted successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } catch (err) {
        setError("Failed to delete facility. Please try again.");
        console.error(err);
      } finally {
        setSubmitting(false);
      }
    }
  };

  // ========== CREATE/UPDATE FACILITY ==========
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit button clicked...");
    
    if (!form.facilityName?.trim() || !form.city?.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);
    setUploadProgress(0);

    let progressInterval;

    try {
      const facilityData = {
        facilityName: form.facilityName.trim(),
        city: form.city.trim(),
        state: form.state || "",
        address: form.address || "",
        district: form.district || "",
        facilityType: form.facilityType || "",
        latitude: Number(form.latitude) || 0,
        longitude: Number(form.longitude) || 0,
        description: form.description || "",
        availability: form.availability || "",
        verified: form.verified || false,
        totalMachines: Number(form.totalMachines) || 0,
        totalExperts: Number(form.totalExperts) || 0,
        active: true,
        technologies: form.technologies || [],
        machineTypes: form.machineTypes || [],
        processes: form.processes || [],
        industries: form.industries || [],
        materials: form.materials || [],
        certifications: form.certifications || [],
      };

      const formData = new FormData();
      
      formData.append(
        "facilityData",
        new Blob([JSON.stringify(facilityData)], {
          type: "application/json",
        })
      );

      if (form.coverImage instanceof File) {
        formData.append("coverImage", form.coverImage);
      }

      formData.append("vendorId", String(VENDOR_ID));

      console.log("===== FormData =====");
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + 10;
        });
      }, 200);

      let response;
      if (editingId) {
        response = await facilityService.updateFacility(editingId, formData);
      } else {
        response = await facilityService.createFacility(formData);
      }

      clearInterval(progressInterval);
      setUploadProgress(100);

      console.log("API Response:", response);

      setSuccessMessage(editingId ? "Facility updated successfully!" : "Facility created successfully!");
      
      closeModal();
      
      setTimeout(async () => {
        await fetchFacilities();
        setUploadProgress(0);
      }, 500);
      
      setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);

    } catch (err) {
      console.error("API Error:", err);
      if (progressInterval) {
        clearInterval(progressInterval);
      }
      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Response:", err.response.data);
      }
      setError(
        err?.response?.data?.message || 
        err?.response?.data?.error || 
        err?.message || 
        "Failed to save facility."
      );
      setUploadProgress(0);
    } finally {
      setSubmitting(false);
    }
  };

  // ========== MACHINE CRUD ==========
  const openAddMachineModal = (facilityId) => {
    setEditingMachineFacilityId(facilityId);
    setEditingMachineId(null);
    const facility = facilities.find(f => f.id === facilityId);
    setMachineForm({ 
      ...EMPTY_MACHINE, 
      centre: facility?.facilityName || "" 
    });
    setMachineImages([]);
    setShowMachineModal(true);
    setError(null);
    setSuccessMessage(null);
    if (machineFileInputRef.current) {
      machineFileInputRef.current.value = '';
    }
  };

  const openEditMachineModal = (facilityId, machine) => {
    setEditingMachineFacilityId(facilityId);
    setEditingMachineId(machine.id);
    setMachineForm({ 
      ...machine, 
      rate: String(machine.rate),
      quantity: machine.quantity || 1,
      status: machine.status || "AVAILABLE"
    });
    setMachineImages([]);
    setShowMachineModal(true);
    setError(null);
    setSuccessMessage(null);
    if (machineFileInputRef.current) {
      machineFileInputRef.current.value = '';
    }
  };

  const closeMachineModal = () => {
    setShowMachineModal(false);
    setMachineForm(EMPTY_MACHINE);
    setMachineImages([]);
    setEditingMachineFacilityId(null);
    setEditingMachineId(null);
    setError(null);
    setSuccessMessage(null);
    if (machineFileInputRef.current) {
      machineFileInputRef.current.value = '';
    }
  };

  const handleMachineFormChange = (field, value) => {
    setMachineForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleDeleteMachine = async (facilityId, machineId) => {
    if (window.confirm("Are you sure you want to delete this machine?")) {
      try {
        setSubmitting(true);
        await facilityService.deleteMachine(facilityId, machineId);
        await fetchFacilities();
        setSuccessMessage("Machine deleted successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } catch (err) {
        setError("Failed to delete machine. Please try again.");
        console.error(err);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handleMachineSubmit = async (e) => {
    e.preventDefault();
    if (!machineForm.name?.trim() || !machineForm.id?.trim() || !machineForm.rate) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const machineData = {
        id: machineForm.id.trim(),
        name: machineForm.name.trim(),
        category: machineForm.category,
        centre: machineForm.centre,
        make: machineForm.make.trim(),
        model: machineForm.model || "",
        serialNumber: machineForm.serialNumber || "",
        rate: Number(machineForm.rate),
        quantity: Number(machineForm.quantity) || 1,
        status: machineForm.status || "AVAILABLE",
        description: machineForm.description || "",
        specifications: machineForm.specifications || "",
        images: machineImages
      };

      console.log("Machine Data being sent:", machineData);

      if (editingMachineId) {
        await facilityService.updateMachine(
          editingMachineFacilityId, 
          editingMachineId,
          machineData
        );
      } else {
        await facilityService.addMachineToFacility(
          editingMachineFacilityId, 
          machineData
        );
      }
      
      await fetchFacilities();

      setSuccessMessage(editingMachineId ? "Machine updated successfully!" : "Machine added successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
      
      closeMachineModal();
    } catch (err) {
      console.error("Failed to save machine:", err);
      setError(err.response?.data?.message || err.message || "Failed to save machine. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // ========== RENDER ==========
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-indigo-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading facilities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8" style={{height:"100vh",overflow:"auto"}}>
      {/* Success/Error Messages */}
      {successMessage && (
        <div className="mb-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-700 shadow-sm">
          <Check size={20} className="flex-shrink-0" />
          <span className="font-medium">{successMessage}</span>
          <button 
            onClick={() => setSuccessMessage(null)}
            className="ml-auto text-emerald-700 hover:text-emerald-900 transition"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 shadow-sm">
          <AlertCircle size={20} className="flex-shrink-0" />
          <span>{error}</span>
          <button 
            onClick={() => setError(null)}
            className="ml-auto text-red-700 hover:text-red-900 transition"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Facilities</h1>
          <p className="mt-1 text-gray-500">
            Manage your facility catalogue — showcase capabilities to innovators
          </p>
        </div>
        <button
          onClick={fetchFacilities}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, location..."
            className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:border-blue-400"
          />
        </div>

        <div className="relative">
          <select
            value={facilityType}
            onChange={(e) => setFacilityType(e.target.value)}
            className="appearance-none rounded-full border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-700 shadow-sm outline-none focus:border-blue-400"
          >
            <option value="All Types">All Types</option>
            {facilityTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <div className="relative">
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="appearance-none rounded-full border border-gray-200 bg-white py-3 pl-4 pr-10 text-sm text-gray-700 shadow-sm outline-none focus:border-blue-400"
          >
            <option value="All Districts">All Districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <Plus size={16} />
          Add Facility
        </button>
      </div>

      {/* Facilities List */}
      <div className="space-y-4">
        {filteredFacilities.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">No facilities found. Click "Add Facility" to get started.</p>
          </div>
        ) : (
          filteredFacilities.map((facility) => (
            <div key={facility.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
              <div 
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50/70 transition"
                onClick={() => toggleExpand(facility.id)}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl overflow-hidden bg-gradient-to-br from-indigo-500 to-blue-500 text-white">
           {facility.coverImage ? (
               <img 
                src={facility.coverImage} 
                alt={facility.name} 
             className="h-full w-full object-cover"
               />
             ) : (
               <Building2 size={20} />
  )}
</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base font-semibold text-gray-900">{facility.facilityName}</h3>
                      {facility.verified && (
                        <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          <CheckCircle size={10} />
                          Verified
                        </span>
                      )}
                      {facility.availability && (
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLES[facility.availability] || "bg-gray-50 text-gray-600"}`}>
                          {facility.availability}
                        </span>
                      )}
                      {facility.rating > 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full">
                          ⭐ {facility.rating}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-0.5 flex-wrap">
                      {facility.city && (
                        <span className="flex items-center gap-1"><MapPin size={12} /> {facility.city}</span>
                      )}
                      {facility.district && <span>{facility.district}</span>}
                      {facility.totalMachines > 0 && (
                        <span className="flex items-center gap-1"><Cpu size={12} /> {facility.totalMachines} Machines</span>
                      )}
                      {facility.totalExperts > 0 && (
                        <span className="flex items-center gap-1"><Users size={12} /> {facility.totalExperts} Experts</span>
                      )}
                      {facility.utilizationPercentage > 0 && (
                        <span className="flex items-center gap-1 text-emerald-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          {facility.utilizationPercentage}% Utilized
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); openEditModal(facility); }}
                    className="p-2 text-gray-400 hover:text-gray-700 transition rounded-lg hover:bg-gray-100"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDelete(facility.id); }}
                    className="p-2 text-pink-400 hover:text-pink-600 transition rounded-lg hover:bg-pink-50"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-700 transition rounded-lg hover:bg-gray-100">
                    {expandedFacilities[facility.id] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
              </div>

              {expandedFacilities[facility.id] && (
                <div className="border-t border-gray-100">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <Cpu size={16} />
                        Machines ({facility.machines?.length || 0})
                      </h4>
                      <button
                        onClick={() => openAddMachineModal(facility.id)}
                        className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 transition"
                      >
                        <Plus size={14} />
                        Add Machine
                      </button>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-gray-200">
                      <table className="w-full text-left">
                        <thead>
  <tr className="border-b border-gray-100 bg-gray-50/60 text-xs font-semibold uppercase tracking-wider text-gray-400">
    <th className="px-4 py-3">Image</th>  {/* New Image Column */}
    <th className="px-4 py-3">Machine</th>
    <th className="px-4 py-3">Category</th>
    <th className="px-4 py-3">Centre</th>
    <th className="px-4 py-3">Make</th>
    <th className="px-4 py-3 text-right">Rate</th>
    <th className="px-4 py-3">Status</th>
    <th className="px-4 py-3 text-right">Actions</th>
  </tr>
</thead>
                        <tbody>
  {facility.machines?.map((machine) => (
    <tr key={machine.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
      {/* Image Column */}
      {/* Image Column */}
<td className="px-4 py-3">
  <div className="flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden bg-gray-100">
    {machine.images && machine.images.length > 0 ? (
      (() => {
        let imageUrl = machine.images[0];
        
        // If it's a string and doesn't start with http, add base URL
        if (typeof imageUrl === 'string' && 
            !imageUrl.startsWith('http://') && 
            !imageUrl.startsWith('https://')) {
          imageUrl = `${API_BASE_URL}${imageUrl}`;
        }
        
        // If it's an object with url property
        if (typeof imageUrl === 'object' && imageUrl.url) {
          imageUrl = imageUrl.url;
          if (!imageUrl.startsWith('http://') && !imageUrl.startsWith('https://')) {
            imageUrl = `${API_BASE_URL}${imageUrl}`;
          }
        }
        
        return (
          <img 
            src={imageUrl}
            alt={machine.name || machine.machineName} 
            className="h-full w-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `
                <div class="text-gray-400 text-xs text-center">
                  <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="text-[8px]">No img</span>
                </div>
              `;
            }}
          />
        );
      })()
    ) : (
      <div className="text-gray-400 text-xs text-center">
        <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className="text-[8px]">No img</span>
      </div>
    )}
  </div>
</td>
      
      {/* Machine Name Column */}
      <td className="px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-gray-900">{machine.name}</p>
          <p className="text-xs text-gray-400">{machine.id}</p>
        </div>
      </td>
      
      {/* Category Column */}
      <td className="px-4 py-3 text-sm text-gray-600">{machine.category}</td>
      
      {/* Centre Column */}
      <td className="px-4 py-3 text-sm text-gray-600">{machine.centre}</td>
      
      {/* Make Column */}
      <td className="px-4 py-3 text-sm text-gray-600">{machine.make}</td>
      
      {/* Rate Column */}
      <td className="px-4 py-3 text-right text-sm font-semibold text-blue-600">
        ₹{machine.rate?.toLocaleString("en-IN") || 0}/hr
      </td>
      
      {/* Status Column */}
      <td className="px-4 py-3">
        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${STATUS_STYLES[machine.status] || "bg-gray-50 text-gray-600"}`}>
          {machine.status}
        </span>
      </td>
      
      {/* Actions Column */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <button 
            onClick={() => openEditMachineModal(facility.id, machine)}
            className="text-gray-400 hover:text-gray-700 transition p-1"
          >
            <Pencil size={14} />
          </button>
          <button 
            onClick={() => handleDeleteMachine(facility.id, machine.id)}
            className="text-pink-400 hover:text-pink-600 transition p-1"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  ))}
  {(!facility.machines || facility.machines.length === 0) && (
    <tr>
      <td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-400">
        No machines added yet. Click "Add Machine" to get started.
      </td>
    </tr>
  )}
</tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* ========== FACILITY MODAL ========== */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={closeModal}>
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5 sticky top-0 bg-white z-10">
              <h2 className="text-lg font-bold text-gray-900">{editingId ? "Edit Facility" : "Add Facility"}</h2>
              <button onClick={closeModal} className="text-gray-400 transition hover:text-gray-700">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-5">
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Facility Name *</label>
                    <input
                      type="text"
                      required
                      value={form.facilityName}
                      onChange={(e) => handleFormChange("facilityName", e.target.value)}
                      placeholder="Enter facility name"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">City *</label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => handleFormChange("city", e.target.value)}
                      placeholder="Enter city"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">State</label>
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => handleFormChange("state", e.target.value)}
                      placeholder="Enter state"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">District</label>
                    <input
                      type="text"
                      value={form.district}
                      onChange={(e) => handleFormChange("district", e.target.value)}
                      placeholder="Enter district"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => handleFormChange("address", e.target.value)}
                      placeholder="Enter address"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Latitude</label>
                    <input
                      type="number"
                      step="any"
                      value={form.latitude}
                      onChange={(e) => handleFormChange("latitude", e.target.value)}
                      placeholder="Enter latitude"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Longitude</label>
                    <input
                      type="number"
                      step="any"
                      value={form.longitude}
                      onChange={(e) => handleFormChange("longitude", e.target.value)}
                      placeholder="Enter longitude"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Description</label>
                    <textarea
                      value={form.description}
                      onChange={(e) => handleFormChange("description", e.target.value)}
                      placeholder="Enter description"
                      rows="3"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 resize-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Facility Type</label>
                    <input
                      type="text"
                      value={form.facilityType}
                      onChange={(e) => handleFormChange("facilityType", e.target.value)}
                      placeholder="Enter facility type"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Availability</label>
                    <input
                      type="text"
                      value={form.availability}
                      onChange={(e) => handleFormChange("availability", e.target.value)}
                      placeholder="Enter availability"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Total Machines</label>
                    <input
                      type="number"
                      min="0"
                      value={form.totalMachines}
                      onChange={(e) => handleFormChange("totalMachines", e.target.value)}
                      placeholder="Enter total machines"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Total Experts</label>
                    <input
                      type="number"
                      min="0"
                      value={form.totalExperts}
                      onChange={(e) => handleFormChange("totalExperts", e.target.value)}
                      placeholder="Enter total experts"
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-500">Verification</label>
                    <select
                      value={form.verified ? "true" : "false"}
                      onChange={(e) => handleFormChange("verified", e.target.value === "true")}
                      className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                    >
                      <option value="true">Verified</option>
                      <option value="false">Not Verified</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Cover Image */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Cover Image</h3>
                <div className="flex items-center gap-4">
                  <div 
                    className="relative w-32 h-32 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition cursor-pointer flex items-center justify-center overflow-hidden"
                    onClick={handleImageClick}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                      accept="image/*"
                      className="hidden"
                    />
                    {form.coverImagePreview ? (
                      <>
                        <img 
                          src={form.coverImagePreview} 
                          alt="Facility preview" 
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeImage(); }}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <div className="text-center">
                        <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">Click to upload</p>
                        <p className="text-[10px] text-gray-400">JPG, PNG, GIF</p>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">Upload a facility cover image</p>
                    <p className="text-xs text-gray-400">Max file size: 5MB</p>
                    {form.coverImage && form.coverImage instanceof File && (
                      <p className="text-xs text-emerald-600 mt-1">
                        ✓ {form.coverImage.name} ({(form.coverImage.size / 1024).toFixed(1)} KB)
                      </p>
                    )}
                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{uploadProgress}% uploaded</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {editingId ? "Saving..." : "Adding..."}
                    </>
                  ) : (
                    editingId ? "Save Changes" : "Add Facility"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========== MACHINE MODAL ========== */}
      {showMachineModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={closeMachineModal}>
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <h2 className="text-lg font-bold text-gray-900">{editingMachineId ? "Edit Machine" : "Add Machine"}</h2>
              <button onClick={closeMachineModal} className="text-gray-400 transition hover:text-gray-700">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleMachineSubmit} className="px-6 py-5" style={{ maxHeight: '80vh', overflow: 'auto' }}>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Machine Code/ID *</label>
                  <input
                    type="text"
                    required
                    disabled={!!editingMachineId}
                    value={machineForm.id}
                    onChange={(e) => handleMachineFormChange("id", e.target.value)}
                    placeholder="Enter machine code (e.g., MC-001)"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 disabled:bg-gray-50 disabled:text-gray-400"
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Machine Name *</label>
                  <input
                    type="text"
                    required
                    value={machineForm.name}
                    onChange={(e) => handleMachineFormChange("name", e.target.value)}
                    placeholder="Enter machine name"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Category</label>
                  <input
                    type="text"
                    value={machineForm.category}
                    onChange={(e) => handleMachineFormChange("category", e.target.value)}
                    placeholder="Enter category"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={machineForm.quantity}
                    onChange={(e) => handleMachineFormChange("quantity", e.target.value)}
                    placeholder="1"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Centre</label>
                  <input
                    type="text"
                    required
                    value={machineForm.centre}
                    onChange={(e) => handleMachineFormChange("centre", e.target.value)}
                    placeholder="Enter centre"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Make</label>
                  <input
                    type="text"
                    required
                    value={machineForm.make}
                    onChange={(e) => handleMachineFormChange("make", e.target.value)}
                    placeholder="Enter make"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Model</label>
                  <input
                    type="text"
                    value={machineForm.model}
                    onChange={(e) => handleMachineFormChange("model", e.target.value)}
                    placeholder="Enter model"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Serial Number</label>
                  <input
                    type="text"
                    value={machineForm.serialNumber}
                    onChange={(e) => handleMachineFormChange("serialNumber", e.target.value)}
                    placeholder="Enter serial number"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Hourly Rate (₹) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={machineForm.rate}
                    onChange={(e) => handleMachineFormChange("rate", e.target.value)}
                    placeholder="Enter rate"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Status</label>
                  <select
                    value={machineForm.status}
                    onChange={(e) => handleMachineFormChange("status", e.target.value)}
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  >
                    <option value="AVAILABLE">Available</option>
                    <option value="RUNNING">Running</option>
                    <option value="MAINTENANCE">Maintenance</option>
                    <option value="BOOKED">Booked</option>
                    <option value="BUSY">Busy</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Description</label>
                  <textarea
                    value={machineForm.description}
                    onChange={(e) => handleMachineFormChange("description", e.target.value)}
                    placeholder="Enter description"
                    rows="2"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 resize-none"
                  />
                </div>

                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Specifications</label>
                  <input
                    type="text"
                    value={machineForm.specifications}
                    onChange={(e) => handleMachineFormChange("specifications", e.target.value)}
                    placeholder="Enter specifications"
                    className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400"
                  />
                </div>

                {/* Machine Images Upload */}
                <div className="col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-gray-500">Machine Images</label>
                  <div className="flex flex-wrap gap-3">
                    <div 
                      className="relative w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition cursor-pointer flex items-center justify-center overflow-hidden"
                      onClick={handleMachineImageClick}
                    >
                      <input
                        type="file"
                        ref={machineFileInputRef}
                        onChange={handleMachineImageChange}
                        accept="image/*"
                        multiple
                        className="hidden"
                      />
                      <div className="text-center">
                        <ImageIcon className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                        <p className="text-[10px] text-gray-500">Add Images</p>
                      </div>
                    </div>
                    
                    {/* Preview uploaded images */}
                    {machineImages.map((file, index) => (
                      <div key={index} className="relative w-24 h-24 rounded-xl border border-gray-200 overflow-hidden">
                        <img 
                          src={URL.createObjectURL(file)} 
                          alt={`Machine ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeMachineImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600 transition"
                        >
                          <X size={12} />
                        </button>
                        <p className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[8px] text-center py-0.5 truncate px-1">
                          {file.name}
                        </p>
                      </div>
                    ))}
                  </div>
                  {machineImages.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">{machineImages.length} image(s) selected</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeMachineModal}
                  className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {editingMachineId ? "Saving..." : "Adding..."}
                    </>
                  ) : (
                    editingMachineId ? "Save Changes" : "Add Machine"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}