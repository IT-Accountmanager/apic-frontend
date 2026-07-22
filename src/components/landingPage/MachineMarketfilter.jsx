// // // MachineMarketplace.jsx
// // import React, { useMemo, useState } from "react";
// // import {
// //     Search,
// //     SlidersHorizontal,
// //     Cpu,
// //     Calendar,
// //     Info,
// //     X,
// //     Clock,
// //     MapPin,
// //     Building,
// //     Wrench,
// //     Check,
// //     ExternalLink,
// //     Filter,
// //     XCircle,
// // } from "lucide-react";
// // import { useNavigate } from "react-router-dom";

// // const CATEGORIES = ["All", "3D Printing", "CNC", "Laser Cutting", "PCB", "Moulding", "Robotics"];

// // const MACHINES = [
// //     {
// //         id: "M-3DP-01",
// //         name: "Industrial FDM 3D Printer",
// //         category: "3D Printing",
// //         make: "Stratasys F770",
// //         centre: "APIC Visakhapatnam",
// //         rate: 850,
// //         status: "Available",
// //         description: "High-precision FDM 3D printer with large build volume. Ideal for prototyping and production parts.",
// //         specs: ["Build Volume: 300x300x300mm", "Layer Resolution: 50 microns", "Material: PLA, ABS, PETG"],
// //     },
// //     {
// //         id: "M-CNC-05",
// //         name: "5-Axis CNC Machining Centre",
// //         category: "CNC",
// //         make: "DMG Mori DMU 50",
// //         centre: "APIC Vijayawada",
// //         rate: 2400,
// //         status: "Running",
// //         description: "Advanced 5-axis machining center for complex geometries. Perfect for aerospace and automotive parts.",
// //         specs: ["Travel: 500x450x400mm", "Spindle Speed: 18,000 RPM", "Tool Magazine: 30 tools"],
// //     },
// //     {
// //         id: "M-LSR-02",
// //         name: "Fiber Laser Cutter 3kW",
// //         category: "Laser Cutting",
// //         make: "Trumpf TruLaser 3030",
// //         centre: "APIC Tirupati",
// //         rate: 1600,
// //         status: "Available",
// //         description: "High-power fiber laser cutter for precision cutting of metals up to 25mm thickness.",
// //         specs: ["Cutting Area: 3000x1500mm", "Max Thickness: 25mm", "Cutting Speed: 40m/min"],
// //     },
// //     {
// //         id: "M-PCB-03",
// //         name: "PCB Prototyping Mill",
// //         category: "PCB",
// //         make: "LPKF ProtoMat S104",
// //         centre: "APIC Kurnool",
// //         rate: 1100,
// //         status: "Available",
// //         description: "Precision PCB prototyping mill for rapid circuit board development.",
// //         specs: ["Working Area: 300x200mm", "Resolution: 1 micron", "Spindle Speed: 60,000 RPM"],
// //     },
// //     {
// //         id: "M-MLD-01",
// //         name: "Injection Moulding Unit",
// //         category: "Moulding",
// //         make: "Arburg Allrounder 270",
// //         centre: "APIC Guntur",
// //         rate: 3200,
// //         status: "Maintenance",
// //         description: "Industrial injection molding machine for high-volume production of plastic parts.",
// //         specs: ["Clamping Force: 1000kN", "Shot Size: 50g", "Cycle Time: 3 seconds"],
// //     },
// //     {
// //         id: "M-ROB-04",
// //         name: "6-Axis Robotic Arm Cell",
// //         category: "Robotics",
// //         make: "KUKA KR 10 R1100",
// //         centre: "APIC Nellore",
// //         rate: 1900,
// //         status: "Running",
// //         description: "Versatile 6-axis robotic arm for welding, assembly, and material handling.",
// //         specs: ["Reach: 1100mm", "Payload: 10kg", "Repeatability: ±0.05mm"],
// //     },
// // ];

// // const STATUS_STYLES = {
// //     Available: "bg-emerald-100 text-emerald-800 border-emerald-200",
// //     Running: "bg-blue-100 text-blue-800 border-blue-200",
// //     Maintenance: "bg-amber-100 text-amber-800 border-amber-200",
// // };

// // const STATUS_ICONS = {
// //     Available: Check,
// //     Running: Clock,
// //     Maintenance: Wrench,
// // };

// // function MachineCard({ machine, onBook, onDetails }) {
// //     const StatusIcon = STATUS_ICONS[machine.status] || Info;

// //     return (
// //         <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1">
// //             <div className="mb-4 flex items-start justify-between">
// //                 <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200/50">
// //                     <Cpu className="h-6 w-6" />
// //                 </span>
// //                 <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[machine.status]}`}>
// //                     <StatusIcon className="h-3 w-3" />
// //                     {machine.status}
// //                 </span>
// //             </div>

// //             <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
// //                 {machine.name}
// //             </h3>
// //             <p className="mt-0.5 text-xs font-mono text-indigo-500">{machine.id}</p>

// //             <div className="mt-4 space-y-2 text-sm">
// //                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
// //                     <span className="text-slate-500">Technology</span>
// //                     <span className="font-medium text-slate-700">{machine.category}</span>
// //                 </div>
// //                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
// //                     <span className="text-slate-500">Make</span>
// //                     <span className="font-medium text-slate-700">{machine.make}</span>
// //                 </div>
// //                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
// //                     <span className="text-slate-500">Centre</span>
// //                     <span className="font-medium text-slate-700">{machine.centre}</span>
// //                 </div>
// //                 <div className="flex items-center justify-between pt-1">
// //                     <span className="text-slate-500">Hourly rate</span>
// //                     <span className="text-lg font-bold text-indigo-600">₹{machine.rate.toLocaleString("en-IN")}<span className="text-sm font-normal text-slate-500">/hr</span></span>
// //                 </div>
// //             </div>

// //             <div className="mt-5 flex items-center gap-2">
// //                 <button 
// //                     onClick={() => onBook(machine)}
// //                     className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200/50 transition-all hover:scale-[1.02] hover:shadow-indigo-300/70"
// //                 >
// //                     <Calendar className="h-4 w-4" />
// //                     Book Now
// //                 </button>
// //                 <button 
// //                     onClick={() => onDetails(machine.id)}
// //                     className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-indigo-50 hover:border-indigo-200"
// //                 >
// //                     <ExternalLink className="h-4 w-4" />
// //                     Details
// //                 </button>
// //             </div>
// //         </div>
// //     );
// // }

// // function BookingPopup({ machine, onClose, onConfirm }) {
// //     const [bookingDate, setBookingDate] = useState("");
// //     const [hours, setHours] = useState(1);
// //     const [name, setName] = useState("");
// //     const [email, setEmail] = useState("");

// //     const totalAmount = machine ? machine.rate * hours : 0;

// //     const handleSubmit = (e) => {
// //         e.preventDefault();
// //         onConfirm({
// //             machine: machine.name,
// //             machineId: machine.id,
// //             date: bookingDate,
// //             hours,
// //             name,
// //             email,
// //             total: totalAmount,
// //         });
// //     };

// //     if (!machine) return null;

// //     return (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
// //             <div className="relative w-full max-w-lg mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden">
// //                 {/* Header */}
// //                 <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
// //                     <div className="flex items-center justify-between">
// //                         <h2 className="text-xl font-bold text-white">Book Machine</h2>
// //                         <button 
// //                             onClick={onClose}
// //                             className="text-white/80 hover:text-white transition-colors"
// //                         >
// //                             <X className="h-6 w-6" />
// //                         </button>
// //                     </div>
// //                     <p className="text-sm text-white/80 mt-1">{machine.name} • {machine.id}</p>
// //                 </div>

// //                 {/* Form */}
// //                 <form onSubmit={handleSubmit} className="p-6 space-y-4">
// //                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                         <div>
// //                             <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
// //                                 Full Name
// //                             </label>
// //                             <input
// //                                 type="text"
// //                                 value={name}
// //                                 onChange={(e) => setName(e.target.value)}
// //                                 className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
// //                                 placeholder="John Doe"
// //                                 required
// //                             />
// //                         </div>
// //                         <div>
// //                             <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
// //                                 Email
// //                             </label>
// //                             <input
// //                                 type="email"
// //                                 value={email}
// //                                 onChange={(e) => setEmail(e.target.value)}
// //                                 className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
// //                                 placeholder="john@example.com"
// //                                 required
// //                             />
// //                         </div>
// //                     </div>

// //                     <div>
// //                         <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
// //                             Booking Date
// //                         </label>
// //                         <input
// //                             type="date"
// //                             value={bookingDate}
// //                             onChange={(e) => setBookingDate(e.target.value)}
// //                             className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
// //                             required
// //                         />
// //                     </div>

// //                     <div>
// //                         <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
// //                             Hours Required
// //                         </label>
// //                         <div className="flex items-center gap-4">
// //                             <input
// //                                 type="range"
// //                                 min="1"
// //                                 max="24"
// //                                 value={hours}
// //                                 onChange={(e) => setHours(Number(e.target.value))}
// //                                 className="flex-1 h-2 rounded-lg bg-indigo-100 appearance-none cursor-pointer accent-indigo-600"
// //                             />
// //                             <span className="text-lg font-bold text-indigo-600 min-w-[60px] text-center">
// //                                 {hours}h
// //                             </span>
// //                         </div>
// //                     </div>

// //                     <div className="bg-slate-50 rounded-xl p-4 space-y-2">
// //                         <div className="flex items-center justify-between text-sm">
// //                             <span className="text-slate-600">Rate per hour</span>
// //                             <span className="font-semibold text-slate-800">₹{machine.rate.toLocaleString("en-IN")}</span>
// //                         </div>
// //                         <div className="flex items-center justify-between text-sm border-t border-slate-200 pt-2">
// //                             <span className="font-semibold text-slate-800">Total Amount</span>
// //                             <span className="text-xl font-bold text-indigo-600">₹{totalAmount.toLocaleString("en-IN")}</span>
// //                         </div>
// //                     </div>

// //                     <button
// //                         type="submit"
// //                         className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/70 transition-all hover:scale-[1.01]"
// //                     >
// //                         Confirm Booking
// //                     </button>
// //                 </form>
// //             </div>
// //         </div>
// //     );
// // }

// // export default function MachineMarketplace() {
// //     const navigate = useNavigate();
// //     const [query, setQuery] = useState("");
// //     const [category, setCategory] = useState("All");
// //     const [bookingMachine, setBookingMachine] = useState(null);
// //     const [showBookingPopup, setShowBookingPopup] = useState(false);

// //     const filtered = useMemo(() => {
// //         return MACHINES.filter((m) => {
// //             const matchesQuery =
// //                 query.trim() === "" ||
// //                 [m.name, m.make, m.centre, m.category, m.id].some((field) =>
// //                     field.toLowerCase().includes(query.trim().toLowerCase())
// //                 );
// //             const matchesCategory = category === "All" || m.category === category;
// //             return matchesQuery && matchesCategory;
// //         });
// //     }, [query, category]);

// //     const handleBook = (machine) => {
// //         setBookingMachine(machine);
// //         setShowBookingPopup(true);
// //     };

// //     const handleBookingConfirm = (bookingData) => {
// //         console.log("Booking confirmed:", bookingData);
// //         alert(`✅ Booking confirmed for ${bookingData.machine}!\nTotal: ₹${bookingData.total.toLocaleString("en-IN")}`);
// //         setShowBookingPopup(false);
// //         setBookingMachine(null);
// //     };

// //     const handleDetails = (machineId) => {
// //         navigate(`/machine/${machineId}`);
// //     };

// //     // Get active filter count
// //     const activeFilterCount = category !== "All" ? 1 : 0;

// //     return (
// //         <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
// //             {/* Hero Section */}
// //             <div className="relative bg-gradient-to-r from-[#0f1c3f] via-[#1a2e6b] to-[#5b21b6] px-4 sm:px-8 pb-16 pt-8 text-white overflow-hidden">
// //                 {/* Premium decorative elements */}
// //                 <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
// //                 <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

// //                 <div className="relative max-w-7xl mx-auto">
// //   <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl">
// //     <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">

// //       {/* Search Bar */}
// //       <div className="relative min-w-[320px] flex-1">
// //         <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
// //         <input
// //           type="text"
// //           value={query}
// //           onChange={(e) => setQuery(e.target.value)}
// //           placeholder="Search machine, technology or make..."
// //           className="w-full rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 py-2.5 pl-9 pr-3 text-sm outline-none focus:bg-white/20 focus:border-white/40 transition"
// //         />
// //       </div>

// //       {/* Clear Button */}
// //       {query && (
// //         <button
// //           onClick={() => setQuery("")}
// //           className="flex items-center gap-1 rounded-lg bg-white/10 px-3 py-2 text-white hover:bg-white/20 whitespace-nowrap"
// //         >
// //           <XCircle className="h-4 w-4" />
// //           Clear
// //         </button>
// //       )}

// //       {/* Category Filters */}
// //       {CATEGORIES.map((c) => (
// //         <button
// //           key={c}
// //           onClick={() => setCategory(c)}
// //           className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
// //             category === c
// //               ? "bg-white text-indigo-700 shadow-lg"
// //               : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
// //           }`}
// //         >
// //           {c}
// //         </button>
// //       ))}

// //       {/* Active Filter Count */}
// //       {activeFilterCount > 0 && (
// //         <span className="whitespace-nowrap rounded-full bg-indigo-600 px-3 py-2 text-sm text-white">
// //           {activeFilterCount} Selected
// //         </span>
// //       )}
// //     </div>
// //   </div>
// // </div>
// //             </div>

// //             {/* Machine Grid */}
// //             <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 -mt-6">
// //                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
// //                     <p className="text-sm text-slate-500 font-medium">
// //                         <span className="text-indigo-600 font-bold">{filtered.length}</span> of {MACHINES.length} machines
// //                     </p>
// //                     <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
// //                         <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
// //                         <span>Available</span>
// //                         <span className="inline-block w-2 h-2 rounded-full bg-blue-400 ml-2"></span>
// //                         <span>Running</span>
// //                         <span className="inline-block w-2 h-2 rounded-full bg-amber-400 ml-2"></span>
// //                         <span>Maintenance</span>
// //                     </div>
// //                 </div>

// //                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
// //                     {filtered.map((m) => (
// //                         <MachineCard 
// //                             key={m.id} 
// //                             machine={m} 
// //                             onBook={handleBook}
// //                             onDetails={handleDetails}
// //                         />
// //                     ))}
// //                 </div>

// //                 {filtered.length === 0 && (
// //                     <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white/50 backdrop-blur-sm py-16 text-center">
// //                         <Info className="mb-3 h-8 w-8 text-slate-300" />
// //                         <p className="text-sm font-medium text-slate-500">No machines match your search.</p>
// //                         <button 
// //                             onClick={() => { setQuery(""); setCategory("All"); }}
// //                             className="mt-3 text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition"
// //                         >
// //                             Clear all filters →
// //                         </button>
// //                     </div>
// //                 )}
// //             </div>

// //             {/* Booking Popup */}
// //             {showBookingPopup && (
// //                 <BookingPopup 
// //                     machine={bookingMachine}
// //                     onClose={() => { setShowBookingPopup(false); setBookingMachine(null); }}
// //                     onConfirm={handleBookingConfirm}
// //                 />
// //             )}
// //         </div>
// //     );
// // }



// // MachineMarketplace.jsx
// import React, { useMemo, useState, useEffect } from "react";
// import {
//     Search,
//     SlidersHorizontal,
//     Cpu,
//     Calendar,
//     Info,
//     X,
//     Clock,
//     MapPin,
//     Building,
//     Wrench,
//     Check,
//     ExternalLink,
//     Filter,
//     XCircle,
//     Loader2
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import facilityService from "../../Users/service/facilityService";

// const CATEGORIES = ["All", "3D Printing", "CNC", "Laser Cutting", "PCB", "Moulding", "Robotics"];

// const STATUS_STYLES = {
//     AVAILABLE: "bg-emerald-100 text-emerald-800 border-emerald-200",
//     RUNNING: "bg-blue-100 text-blue-800 border-blue-200",
//     MAINTENANCE: "bg-amber-100 text-amber-800 border-amber-200",
//     BOOKED: "bg-rose-100 text-rose-800 border-rose-200",
// };

// const STATUS_ICONS = {
//     AVAILABLE: Check,
//     RUNNING: Clock,
//     MAINTENANCE: Wrench,
//     BOOKED: Info,
// };

// function MachineCard({ machine, onBook, onDetails }) {
//     const StatusIcon = STATUS_ICONS[machine.status] || Info;
//     const statusStyle = STATUS_STYLES[machine.status] || "bg-gray-100 text-gray-800 border-gray-200";

//     return (
//         <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1">
//             <div className="mb-4 flex items-start justify-between">
//                 <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200/50">
//                     <Cpu className="h-6 w-6" />
//                 </span>
//                 <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}>
//                     <StatusIcon className="h-3 w-3" />
//                     {machine.status || "Unknown"}
//                 </span>
//             </div>

//             <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
//                 {machine.machineName || machine.name || "Unnamed Machine"}
//             </h3>
//             <p className="mt-0.5 text-xs font-mono text-indigo-500">{machine.machineCode || machine.id || "N/A"}</p>

//             <div className="mt-4 space-y-2 text-sm">
//                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
//                     <span className="text-slate-500">Technology</span>
//                     <span className="font-medium text-slate-700">{machine.categoryName || machine.category || "General"}</span>
//                 </div>
//                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
//                     <span className="text-slate-500">Make</span>
//                     <span className="font-medium text-slate-700">{machine.make || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center justify-between border-b border-slate-100 pb-2">
//                     <span className="text-slate-500">Centre</span>
//                     <span className="font-medium text-slate-700">{machine.facilityName || machine.centre || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center justify-between pt-1">
//                     <span className="text-slate-500">Hourly rate</span>
//                     <span className="text-lg font-bold text-indigo-600">₹{machine.hourlyRate?.toLocaleString("en-IN") || 0}<span className="text-sm font-normal text-slate-500">/hr</span></span>
//                 </div>
//             </div>

//             <div className="mt-5 flex items-center gap-2">
//                 <button 
//                     onClick={() => onBook(machine)}
//                     disabled={machine.status !== "AVAILABLE"}
//                     className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200/50 transition-all ${
//                         machine.status === "AVAILABLE" 
//                             ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:scale-[1.02] hover:shadow-indigo-300/70" 
//                             : "bg-gray-400 cursor-not-allowed"
//                     }`}
//                 >
//                     <Calendar className="h-4 w-4" />
//                     {machine.status === "AVAILABLE" ? "Book Now" : "Not Available"}
//                 </button>
//                 <button 
//                     onClick={() => onDetails(machine.id)}
//                     className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-indigo-50 hover:border-indigo-200"
//                 >
//                     <ExternalLink className="h-4 w-4" />
//                     Details
//                 </button>
//             </div>
//         </div>
//     );
// }

// function BookingPopup({ machine, onClose, onConfirm }) {
//     const [bookingDate, setBookingDate] = useState("");
//     const [hours, setHours] = useState(1);
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");

//     const totalAmount = machine ? machine.hourlyRate * hours : 0;

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         onConfirm({
//             machine: machine.machineName || machine.name,
//             machineId: machine.id,
//             facilityName: machine.facilityName || machine.centre,
//             date: bookingDate,
//             hours,
//             name,
//             email,
//             total: totalAmount,
//         });
//     };

//     if (!machine) return null;

//     return (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
//             <div className="relative w-full max-w-lg mx-4 bg-white rounded-3xl shadow-2xl overflow-hidden">
//                 <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
//                     <div className="flex items-center justify-between">
//                         <h2 className="text-xl font-bold text-white">Book Machine</h2>
//                         <button 
//                             onClick={onClose}
//                             className="text-white/80 hover:text-white transition-colors"
//                         >
//                             <X className="h-6 w-6" />
//                         </button>
//                     </div>
//                     <p className="text-sm text-white/80 mt-1">{machine.machineName || machine.name} • {machine.machineCode || machine.id}</p>
//                 </div>

//                 <form onSubmit={handleSubmit} className="p-6 space-y-4">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
//                                 Full Name
//                             </label>
//                             <input
//                                 type="text"
//                                 value={name}
//                                 onChange={(e) => setName(e.target.value)}
//                                 className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
//                                 placeholder="John Doe"
//                                 required
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
//                                 Email
//                             </label>
//                             <input
//                                 type="email"
//                                 value={email}
//                                 onChange={(e) => setEmail(e.target.value)}
//                                 className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
//                                 placeholder="john@example.com"
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
//                             Booking Date
//                         </label>
//                         <input
//                             type="date"
//                             value={bookingDate}
//                             onChange={(e) => setBookingDate(e.target.value)}
//                             className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
//                             required
//                         />
//                     </div>

//                     <div>
//                         <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
//                             Hours Required
//                         </label>
//                         <div className="flex items-center gap-4">
//                             <input
//                                 type="range"
//                                 min="1"
//                                 max="24"
//                                 value={hours}
//                                 onChange={(e) => setHours(Number(e.target.value))}
//                                 className="flex-1 h-2 rounded-lg bg-indigo-100 appearance-none cursor-pointer accent-indigo-600"
//                             />
//                             <span className="text-lg font-bold text-indigo-600 min-w-[60px] text-center">
//                                 {hours}h
//                             </span>
//                         </div>
//                     </div>

//                     <div className="bg-slate-50 rounded-xl p-4 space-y-2">
//                         <div className="flex items-center justify-between text-sm">
//                             <span className="text-slate-600">Rate per hour</span>
//                             <span className="font-semibold text-slate-800">₹{machine.hourlyRate?.toLocaleString("en-IN") || 0}</span>
//                         </div>
//                         <div className="flex items-center justify-between text-sm border-t border-slate-200 pt-2">
//                             <span className="font-semibold text-slate-800">Total Amount</span>
//                             <span className="text-xl font-bold text-indigo-600">₹{totalAmount.toLocaleString("en-IN")}</span>
//                         </div>
//                     </div>

//                     <button
//                         type="submit"
//                         className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/70 transition-all hover:scale-[1.01]"
//                     >
//                         Confirm Booking
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default function MachineMarketplace() {
//     const navigate = useNavigate();
//     const [query, setQuery] = useState("");
//     const [category, setCategory] = useState("All");
//     const [machines, setMachines] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [bookingMachine, setBookingMachine] = useState(null);
//     const [showBookingPopup, setShowBookingPopup] = useState(false);

//     useEffect(() => {
//         fetchMachines();
//     }, []);

//     const fetchMachines = async () => {
//         setLoading(true);
//         setError("");

//         try {
//             const response = await facilityService.getAvailableMachines();
//             console.log("Available machines response:", response);

//             let machinesData = [];
//             if (Array.isArray(response)) {
//                 machinesData = response;
//             } else if (response.data && Array.isArray(response.data)) {
//                 machinesData = response.data;
//             } else if (response.success && response.data && Array.isArray(response.data)) {
//                 machinesData = response.data;
//             } else {
//                 machinesData = [];
//                 setError(response.message || "No machines found.");
//             }

//             setMachines(machinesData);
//         } catch (err) {
//             console.error("Error fetching machines:", err);
//             setError(err.message || "Failed to load machines. Please try again.");
//             setMachines([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const filtered = useMemo(() => {
//         return machines.filter((m) => {
//             const searchFields = [
//                 m.machineName, 
//                 m.name, 
//                 m.make, 
//                 m.facilityName, 
//                 m.centre, 
//                 m.categoryName, 
//                 m.category, 
//                 m.machineCode, 
//                 m.id
//             ];

//             const matchesQuery =
//                 query.trim() === "" ||
//                 searchFields.some((field) =>
//                     field?.toLowerCase().includes(query.trim().toLowerCase())
//                 );

//             const matchesCategory = category === "All" || 
//                 m.categoryName === category || 
//                 m.category === category;

//             return matchesQuery && matchesCategory;
//         });
//     }, [machines, query, category]);

//     const handleBook = (machine) => {
//         if (machine.status !== "AVAILABLE") return;
//         setBookingMachine(machine);
//         setShowBookingPopup(true);
//     };

//     const handleBookingConfirm = (bookingData) => {
//         console.log("Booking confirmed:", bookingData);
//         alert(`✅ Booking confirmed for ${bookingData.machine}!\nTotal: ₹${bookingData.total.toLocaleString("en-IN")}`);
//         setShowBookingPopup(false);
//         setBookingMachine(null);
//     };

//     const handleDetails = (machineId) => {
//         navigate(`/machine/${machineId}`);
//     };

//     const activeFilterCount = category !== "All" ? 1 : 0;

//     if (loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
//                 <span className="ml-3 text-gray-600">Loading machines...</span>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
//             {/* Hero Section */}
//             <div className="relative bg-gradient-to-r from-[#0f1c3f] via-[#1a2e6b] to-[#5b21b6] px-4 sm:px-8 pb-16 pt-8 text-white overflow-hidden">
//                 <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
//                 <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

//                 <div className="relative max-w-7xl mx-auto">
//                     <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl">
//                         <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
//                             <div className="relative min-w-[320px] flex-1">
//                                 <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
//                                 <input
//                                     type="text"
//                                     value={query}
//                                     onChange={(e) => setQuery(e.target.value)}
//                                     placeholder="Search machine, technology or make..."
//                                     className="w-full rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 py-2.5 pl-9 pr-3 text-sm outline-none focus:bg-white/20 focus:border-white/40 transition"
//                                 />
//                             </div>

//                             {query && (
//                                 <button
//                                     onClick={() => setQuery("")}
//                                     className="flex items-center gap-1 rounded-lg bg-white/10 px-3 py-2 text-white hover:bg-white/20 whitespace-nowrap"
//                                 >
//                                     <XCircle className="h-4 w-4" />
//                                     Clear
//                                 </button>
//                             )}

//                             {CATEGORIES.map((c) => (
//                                 <button
//                                     key={c}
//                                     onClick={() => setCategory(c)}
//                                     className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
//                                         category === c
//                                             ? "bg-white text-indigo-700 shadow-lg"
//                                             : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
//                                     }`}
//                                 >
//                                     {c}
//                                 </button>
//                             ))}

//                             {activeFilterCount > 0 && (
//                                 <span className="whitespace-nowrap rounded-full bg-indigo-600 px-3 py-2 text-sm text-white">
//                                     {activeFilterCount} Selected
//                                 </span>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Machine Grid */}
//             <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 -mt-6">
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
//                     <p className="text-sm text-slate-500 font-medium">
//                         <span className="text-indigo-600 font-bold">{filtered.length}</span> of {machines.length} machines
//                     </p>
//                     <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
//                         <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
//                         <span>Available</span>
//                         <span className="inline-block w-2 h-2 rounded-full bg-blue-400 ml-2"></span>
//                         <span>Running</span>
//                         <span className="inline-block w-2 h-2 rounded-full bg-amber-400 ml-2"></span>
//                         <span>Maintenance</span>
//                         <span className="inline-block w-2 h-2 rounded-full bg-rose-400 ml-2"></span>
//                         <span>Booked</span>
//                     </div>
//                 </div>

//                 {error && (
//                     <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
//                         {error}
//                     </div>
//                 )}

//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
//                     {filtered.map((m) => (
//                         <MachineCard 
//                             key={m.id} 
//                             machine={m} 
//                             onBook={handleBook}
//                             onDetails={handleDetails}
//                         />
//                     ))}
//                 </div>

//                 {filtered.length === 0 && !loading && (
//                     <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white/50 backdrop-blur-sm py-16 text-center">
//                         <Info className="mb-3 h-8 w-8 text-slate-300" />
//                         <p className="text-sm font-medium text-slate-500">No machines match your search.</p>
//                         <button 
//                             onClick={() => { setQuery(""); setCategory("All"); }}
//                             className="mt-3 text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition"
//                         >
//                             Clear all filters →
//                         </button>
//                     </div>
//                 )}
//             </div>

//             {/* Booking Popup */}
//             {showBookingPopup && (
//                 <BookingPopup 
//                     machine={bookingMachine}
//                     onClose={() => { setShowBookingPopup(false); setBookingMachine(null); }}
//                     onConfirm={handleBookingConfirm}
//                 />
//             )}
//         </div>
//     );
// }





// MachineMarketplace.jsx
import React, { useMemo, useState, useEffect } from "react";
import {
    Search,
    Cpu,
    Calendar,
    Info,
    X,
    Clock,
    MapPin,
    Building,
    Wrench,
    Check,
    ExternalLink,
    XCircle,
    Loader2,
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import facilityService from "../../Users/service/facilityService";
import authService from "../../service/authService";
import BookingModal from "../../Users/components/modules/machines/BookingModal";

const STATUS_STYLES = {
    AVAILABLE: "bg-emerald-100 text-emerald-800 border-emerald-200",
    RUNNING: "bg-blue-100 text-blue-800 border-blue-200",
    MAINTENANCE: "bg-amber-100 text-amber-800 border-amber-200",
    BOOKED: "bg-rose-100 text-rose-800 border-rose-200",
};

const STATUS_ICONS = {
    AVAILABLE: Check,
    RUNNING: Clock,
    MAINTENANCE: Wrench,
    BOOKED: Info,
};

function MachineCard({ machine, onBook, onDetails }) {
    const StatusIcon = STATUS_ICONS[machine.status] || Info;
    const statusStyle = STATUS_STYLES[machine.status] || "bg-gray-100 text-gray-800 border-gray-200";

    return (
        <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1">
            <div className="mb-4 flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-200/50">
                    <Cpu className="h-6 w-6" />
                </span>
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle}`}>
                    <StatusIcon className="h-3 w-3" />
                    {machine.status || "Unknown"}
                </span>
            </div>

            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {machine.machineName || machine.name || "Unnamed Machine"}
            </h3>
            <p className="mt-0.5 text-xs font-mono text-indigo-500">{machine.machineCode || machine.id || "N/A"}</p>

            <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Technology</span>
                    <span className="font-medium text-slate-700">{machine.categoryName || machine.category || "General"}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Make</span>
                    <span className="font-medium text-slate-700">{machine.make || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-500">Centre</span>
                    <span className="font-medium text-slate-700">{machine.facilityName || machine.centre || "N/A"}</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-500">Hourly rate</span>
                    <span className="text-lg font-bold text-indigo-600">₹{machine.hourlyRate?.toLocaleString("en-IN") || 0}<span className="text-sm font-normal text-slate-500">/hr</span></span>
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2">
                <button
                    onClick={() => onBook(machine)}
                    disabled={machine.status !== "AVAILABLE"}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200/50 transition-all ${machine.status === "AVAILABLE"
                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:scale-[1.02] hover:shadow-indigo-300/70"
                        : "bg-gray-400 cursor-not-allowed"
                        }`}
                >
                    <Calendar className="h-4 w-4" />
                    {machine.status === "AVAILABLE" ? "Book Now" : "Not Available"}
                </button>
                {/* <button
                    onClick={() => onDetails(machine.id)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-indigo-50 hover:border-indigo-200"
                >
                    <ExternalLink className="h-4 w-4" />
                    Details
                </button> */}
            </div>
        </div>
    );
}

// Login Popup Component
// Login Popup Component
function LoginPopup({ onClose, onLoginSuccess }) {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await authService.login(identifier, password, 'user');
            console.log("Login response:", response);

            if (response.success) {
                onLoginSuccess();
                onClose();
            } else {
                setError(response.message || "Login failed. Please try again.");
            }
        } catch (err) {
            console.error("Login error:", err);
            setError(err.message || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        alert('🔵 Google Sign-In initiated');
    };

    const handleFacebookLogin = () => {
        alert('🔵 Facebook Sign-In initiated');
    };

    const handleGithubLogin = () => {
        alert('⚫ GitHub Sign-In initiated');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="p-8">
                    {/* Header */}
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                        <p className="text-sm text-gray-500 mt-1">Sign in to your innovator dashboard</p>
                    </div>

                    {/* Error message */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email/Phone Field */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="text"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
                                placeholder="innovator@apic.in"
                                required
                            />
                        </div>

                        {/* Password Field */}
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

                        {/* Remember Me & Forgot Password */}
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

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/70 transition-all hover:scale-[1.01] disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-xs text-gray-400 font-medium">Or continue with</span>
                        <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* Social Login Buttons */}
                    <div className="grid grid-cols-3 gap-3">
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 hover:bg-gray-50 transition"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-xs font-medium text-gray-600 hidden sm:inline">Google</span>
                        </button>
                        <button
                            type="button"
                            onClick={handleFacebookLogin}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 hover:bg-gray-50 transition"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#1877F2">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            <span className="text-xs font-medium text-gray-600 hidden sm:inline">Facebook</span>
                        </button>
                        <button
                            type="button"
                            onClick={handleGithubLogin}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 hover:bg-gray-50 transition"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#000">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            <span className="text-xs font-medium text-gray-600 hidden sm:inline">GitHub</span>
                        </button>
                    </div>

                    {/* Sign Up Link */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don't have an account?{" "}
                        <a href="/register" className="text-indigo-600 font-semibold hover:underline">
                            Sign up now
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function MachineMarketplace() {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [bookingMachine, setBookingMachine] = useState(null);
    const [showBookingPopup, setShowBookingPopup] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);

    // Get userId from localStorage
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetchMachines();
    }, []);

    const fetchMachines = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await facilityService.getAvailableMachines();
            console.log("Available machines response:", response);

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

    const filtered = useMemo(() => {
        return machines.filter((m) => {
            const searchFields = [
                m.machineName,
                m.name,
                m.make,
                m.facilityName,
                m.centre,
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

        // Check if user is logged in
        const userId = localStorage.getItem('userId');
        if (!userId) {
            setBookingMachine(machine);
            setShowLoginPopup(true);
            return;
        }

        setBookingMachine(machine);
        setShowBookingPopup(true);
    };

    const handleLoginSuccess = () => {
        // After successful login, open booking popup
        if (bookingMachine) {
            setShowBookingPopup(true);
        }
    };

    const handleBookingConfirm = (bookingData) => {
        console.log("Booking confirmed:", bookingData);

        // ✅ Check if bookingData has the required properties
        const machineName = bookingData.machine || bookingData.machineName || "Machine";
        const total = bookingData.total || bookingData.totalAmount || 0;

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
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                <span className="ml-3 text-gray-600">Loading machines...</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-[#0f1c3f] via-[#1a2e6b] to-[#5b21b6] px-4 sm:px-8 pb-16 pt-8 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

                <div className="relative max-w-7xl mx-auto">
                    <div style={{ display: "flex", justifyContent: "space-between" }} className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl">
                        {/* Search Bar - Fixed */}
                        <div className="flex items-center gap-3">
                            <div className="relative flex-1 min-w-[200px]">
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search machine, technology or make..."
                                    className="w-full rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 py-2.5 pl-9 pr-3 text-sm outline-none focus:bg-white/20 focus:border-white/40 transition"
                                />
                            </div>

                            {query && (
                                <button
                                    onClick={() => setQuery("")}
                                    className="flex items-center gap-1 rounded-lg bg-white/10 px-3 py-2 text-white hover:bg-white/20 whitespace-nowrap shrink-0"
                                >
                                    <XCircle className="h-4 w-4" />
                                    Clear
                                </button>
                            )}
                        </div>

                        {/* Categories - Scrollable */}
                        <div className="flex items-center gap-3 border-white/10 overflow-x-auto scrollbar-hide">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setCategory(c)}
                                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all shrink-0 ${category === c
                                        ? "bg-white text-indigo-700 shadow-lg"
                                        : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
                                        }`}
                                >
                                    {c}
                                </button>
                            ))}

                            {activeFilterCount > 0 && (
                                <span className="whitespace-nowrap rounded-full bg-indigo-600 px-3 py-2 text-sm text-white shrink-0">
                                    {activeFilterCount} Selected
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Machine Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 -mt-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
                    <p className="text-sm text-slate-500 font-medium">
                        <span className="text-indigo-600 font-bold">{filtered.length}</span> of {machines.length} machines
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>Available</span>
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-400 ml-2"></span>
                        <span>Running</span>
                        <span className="inline-block w-2 h-2 rounded-full bg-amber-400 ml-2"></span>
                        <span>Maintenance</span>
                        <span className="inline-block w-2 h-2 rounded-full bg-rose-400 ml-2"></span>
                        <span>Booked</span>
                    </div>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {filtered.map((m) => (
                        <MachineCard
                            key={m.id}
                            machine={m}
                            onBook={handleBook}
                            onDetails={handleDetails}
                        />
                    ))}
                </div>

                {filtered.length === 0 && !loading && (
                    <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-white/50 backdrop-blur-sm py-16 text-center">
                        <Info className="mb-3 h-8 w-8 text-slate-300" />
                        <p className="text-sm font-medium text-slate-500">No machines match your search.</p>
                        <button
                            onClick={() => { setQuery(""); setCategory("All"); }}
                            className="mt-3 text-indigo-600 font-semibold text-sm hover:text-indigo-700 transition"
                        >
                            Clear all filters →
                        </button>
                    </div>
                )}
            </div>

            {/* Booking Popup */}
            {showBookingPopup && bookingMachine && (
                <BookingModal
                    machine={bookingMachine}
                    facilityName={bookingMachine.facilityName}
                    onClose={() => { setShowBookingPopup(false); setBookingMachine(null); }}
                    onConfirm={handleBookingConfirm}
                />
            )}

            {/* Login Popup */}
            {showLoginPopup && (
                <LoginPopup
                    onClose={() => { setShowLoginPopup(false); setBookingMachine(null); }}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}
        </div>
    );
}