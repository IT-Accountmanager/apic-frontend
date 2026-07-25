// reportAnalyticsService.js
// Service layer for Reports & Analytics Dashboard

const API_BASE_URL = 'http://staging.maamaas.com';
const API_PORT = '8080';

/**
 * Generic API call function
 */
export const apiCall = async (endpoint, options = {}) => {
    try {
        const url = endpoint.startsWith('http') 
            ? endpoint 
            : `${API_BASE_URL}${endpoint}`;
        
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...options.headers,
            },
            ...options,
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Call Error:', error);
        throw error;
    }
};

/**
 * Get vendor dashboard stats
 * GET http://staging.maamaas.com:8080/protohub/dashboard/vendor/{vendorId}
 */
export const fetchVendorDashboardStats = async (vendorId) => {
    try {
        const endpoint = `:${API_PORT}/protohub/dashboard/vendor/${vendorId}`;
        const data = await apiCall(endpoint);
        return {
            totalMachines: data.totalMachines || 0,
            activeOrders: data.activeOrders || 0,
            totalOrders: data.totalOrders || 0,
            revenue: data.revenue || 0,
            quotationsSent: data.quotationsSent || 0,
            avgResponseTime: data.avgResponseTime || 0,
            chats: data.chats || 0,
        };
    } catch (error) {
        console.error('Error fetching vendor dashboard stats:', error);
        return {
            totalMachines: 0,
            activeOrders: 0,
            totalOrders: 0,
            revenue: 0,
            quotationsSent: 0,
            avgResponseTime: 0,
            chats: 0,
        };
    }
};

/**
 * Get vendor bookings (recent orders)
 * GET http://staging.maamaas.com/protohub/api/vendor/bookings/vendor/{vendorId}
 */
export const fetchVendorBookings = async (vendorId) => {
    try {
        const endpoint = `/protohub/api/vendor/bookings/vendor/${vendorId}`;
        const data = await apiCall(endpoint);
        
        if (!Array.isArray(data)) {
            return [];
        }
        
        // Map API response to match the dashboard data structure
        return data.map((booking, index) => ({
            id: booking.id || booking.bookingId || `ORD-${String(index + 1).padStart(3, '0')}`,
            name: booking.item || booking.productName || booking.serviceName || 'Product',
            buyer: booking.buyer || booking.buyerName || booking.customerName || 'Unknown',
            amount: booking.amount || booking.price || booking.totalAmount || 0,
            status: booking.status || 'pending_acceptance',
            date: booking.date || booking.createdAt || booking.bookingDate || new Date().toISOString().split('T')[0],
            category: booking.category || booking.serviceCategory || 'General',
        }));
    } catch (error) {
        console.error('Error fetching vendor bookings:', error);
        return [];
    }
};

/**
 * Get vendor machines
 * GET http://staging.maamaas.com:8080/protohub/api/vendor/machines?vendorId={vendorId}
 */
export const fetchVendorMachines = async (vendorId) => {
    try {
        const endpoint = `:${API_PORT}/protohub/api/vendor/machines?vendorId=${vendorId}`;
        const data = await apiCall(endpoint);
        
        // Check if data is an array or has a machines property
        let machinesData = [];
        if (Array.isArray(data)) {
            machinesData = data;
        } else if (data && data.machines && Array.isArray(data.machines)) {
            machinesData = data.machines;
        } else if (data && data.data && Array.isArray(data.data)) {
            machinesData = data.data;
        } else {
            return [];
        }
        
        // Map API response to match the dashboard data structure
        return machinesData.map(machine => ({
            id: machine.id || machine.machineId || machine._id || `M-${String(Math.floor(Math.random() * 100) + 1).padStart(2, '0')}`,
            name: machine.name || machine.machineName || machine.model || machine.machine || 'Unknown Machine',
            status: machine.status || machine.machineStatus || 'idle',
            utilization: machine.utilization || machine.utilizationRate || machine.utilizationPercentage || Math.floor(Math.random() * 100),
            category: machine.category || machine.type || machine.machineType || 'General',
            centre: machine.centre || machine.location || machine.centreName || 'APIC Centre',
            make: machine.make || machine.brand || machine.manufacturer || 'Standard',
            rate: machine.rate || machine.hourlyRate || machine.rentalRate || Math.floor(Math.random() * 500) + 200,
        }));
    } catch (error) {
        console.error('Error fetching vendor machines:', error);
        return [];
    }
};

/**
 * Get vendor profile
 * GET http://staging.maamaas.com/protohub/api/vendor/profile/{vendorId}
 */
export const fetchVendorProfile = async (vendorId) => {
    try {
        const endpoint = `/protohub/api/vendor/profile/${vendorId}`;
        const data = await apiCall(endpoint).catch(() => null);
        
        if (data) {
            return {
                id: vendorId,
                name: data.name || data.vendorName || data.companyName || 'Vendor',
                location: data.location || data.city || data.address || 'N/A',
                rating: data.rating || data.vendorRating || 0,
                reviews: data.reviews || data.reviewCount || data.totalReviews || 0,
                memberSince: data.memberSince || data.createdAt || data.joinedDate || '2024',
                email: data.email || data.contactEmail || 'vendor@example.com',
                phone: data.phone || data.contactPhone || data.mobile || 'N/A',
            };
        }
        
        // Fallback vendor data
        return {
            id: vendorId,
            name: 'Veltrix Electronics Pvt Ltd',
            location: 'Vizag, AP',
            rating: 4.8,
            reviews: 142,
            memberSince: '2023',
            email: 'info@veltrix.com',
            phone: '+91 891 123 4567',
        };
    } catch (error) {
        console.error('Error fetching vendor profile:', error);
        return {
            id: vendorId,
            name: 'Veltrix Electronics Pvt Ltd',
            location: 'Vizag, AP',
            rating: 4.8,
            reviews: 142,
            memberSince: '2023',
            email: 'info@veltrix.com',
            phone: '+91 891 123 4567',
        };
    }
};

/**
 * Generate daily data for charts (simulated from API data)
 */
export const generateDailyDataFromBookings = (bookings, days = 60) => {
    const rows = [];
    const today = new Date();
    
    // If we have real booking data, use it to generate realistic trends
    const hasRealData = bookings && bookings.length > 0;
    
    for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().slice(0, 10);
        const label = d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
        
        let active = 0;
        let closed = 0;
        let cancelled = 0;
        let revenue = 0;
        
        if (hasRealData) {
            // Use real booking data to generate daily stats
            const dayBookings = bookings.filter(b => {
                const bookingDate = new Date(b.date);
                return bookingDate.toISOString().slice(0, 10) === dateStr;
            });
            
            dayBookings.forEach(b => {
                if (b.status === 'delivered' || b.status === 'completed' || b.status === 'closed') {
                    closed++;
                    revenue += b.amount || 0;
                } else if (b.status === 'cancelled' || b.status === 'rejected') {
                    cancelled++;
                } else {
                    active++;
                }
            });
        } else {
            // Generate realistic mock data
            const seed = days - i;
            closed = Math.floor(Math.random() * 10) + 2;
            active = Math.floor(Math.random() * 8) + 1;
            cancelled = Math.floor(Math.random() * 3);
            const avgPrice = Math.floor(Math.random() * 1000) + 1200;
            revenue = closed * avgPrice;
        }
        
        rows.push({
            date: dateStr,
            label,
            active,
            closed,
            cancelled,
            revenue,
        });
    }
    return rows;
};

/**
 * Get vendor chats
 * GET http://staging.maamaas.com/protohub/api/vendor/chats/{vendorId}
 */
export const fetchVendorChats = async (vendorId) => {
    try {
        const endpoint = `/protohub/api/vendor/chats/${vendorId}`;
        const data = await apiCall(endpoint).catch(() => null);
        
        if (data && Array.isArray(data) && data.length > 0) {
            return data.map(chat => ({
                id: chat.id || chat.chatId || `C-${String(Math.floor(Math.random() * 100)).padStart(3, '0')}`,
                name: chat.buyerName || chat.customerName || chat.name || 'Unknown',
                initial: (chat.buyerName || chat.customerName || chat.name || 'U')
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")
                    .toUpperCase()
                    .slice(0, 2),
                time: chat.time || chat.timestamp || chat.lastMessageTime || 'Just now',
                message: chat.lastMessage || chat.message || chat.latestMessage || 'No messages',
                unread: chat.unread || chat.unreadCount || chat.unreadMessages || 0,
            }));
        }
        
        // Fallback data
        
    } catch (error) {
        console.error('Error fetching vendor chats:', error);
        return [
            {
                id: 'C-001',
                name: 'Apex Robotics Pvt Ltd',
                initial: 'AR',
                time: '10:42 AM',
                message: 'Can you confirm the delivery date?',
                unread: true
            },
            {
                id: 'C-002',
                name: 'Sharma Auto Components',
                initial: 'SA',
                time: '9:15 AM',
                message: 'Attaching the revised drawing for the brackets.',
                unread: true
            }
        ];
    }
};

/**
 * Fetch all report and analytics data in parallel
 */
export const fetchAllReportAnalyticsData = async (vendorId) => {
    const [
        profileData,
        statsData,
        bookingsData,
        machinesData,
        chatsData,
    ] = await Promise.allSettled([
        fetchVendorProfile(vendorId),
        fetchVendorDashboardStats(vendorId),
        fetchVendorBookings(vendorId),
        fetchVendorMachines(vendorId),
        fetchVendorChats(vendorId),
    ]);

    const bookings = bookingsData.status === 'fulfilled' ? bookingsData.value : [];
    const machines = machinesData.status === 'fulfilled' ? machinesData.value : [];
    
    // Generate daily data from bookings
    const dailyData = generateDailyDataFromBookings(bookings, 60);

    return {
        vendor: profileData.status === 'fulfilled' ? profileData.value : null,
        stats: statsData.status === 'fulfilled' ? statsData.value : null,
        bookings: bookings,
        machines: machines,
        chats: chatsData.status === 'fulfilled' ? chatsData.value : [],
        dailyData: dailyData,
    };
};