// vendorDashboardService.js
// Service layer for Vendor Dashboard API calls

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
 */
export const fetchVendorDashboard = async (id) => {
    try {
        const endpoint = `:${API_PORT}/protohub/dashboard/vendor/${id}`;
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
        console.error('Error fetching vendor dashboard:', error);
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
 * Get all vendors dashboard stats
 */
export const fetchAllVendorsDashboard = async () => {
    try {
        const endpoint = `:${API_PORT}/protohub/dashboard/all`;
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
        console.error('Error fetching all vendors dashboard:', error);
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
 * Get vendor machines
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
        
        return machinesData.map(machine => ({
            id: machine.id || machine.machineId || machine._id || 'N/A',
            name: machine.name || machine.machineName || machine.model || machine.machine || 'Unknown Machine',
            status: machine.status || machine.machineStatus || 'idle',
            utilization: machine.utilization || machine.utilizationRate || machine.utilizationPercentage || 0,
        }));
    } catch (error) {
        console.error('Error fetching vendor machines:', error);
        return [];
    }
};

/**
 * Get vendor bookings (recent orders)
 */
export const fetchVendorBookings = async (id) => {
    try {
        const endpoint = `/protohub/api/vendor/bookings/vendor/${id}`;
        const data = await apiCall(endpoint);
        
        if (!Array.isArray(data)) {
            return [];
        }
        
        return data.map(booking => ({
            id: booking.id || booking.bookingId || 'N/A',
            item: booking.item || booking.productName || booking.serviceName || 'Product',
            buyer: booking.buyer || booking.buyerName || booking.customerName || 'Unknown',
            amount: booking.amount || booking.price || booking.totalAmount || 0,
            status: booking.status || 'pending_acceptance',
            date: booking.date || booking.createdAt || booking.bookingDate || new Date().toISOString().split('T')[0],
        }));
    } catch (error) {
        console.error('Error fetching vendor bookings:', error);
        return [];
    }
};

/**
 * Get vendor chats
 */
export const fetchVendorChats = async (id) => {
    try {
        const endpoint = `/protohub/api/vendor/chats/${id}`;
        const data = await apiCall(endpoint).catch(() => null);
        
        if (data && Array.isArray(data) && data.length > 0) {
            return data.map(chat => ({
                id: chat.id || chat.chatId || 'N/A',
                name: chat.buyerName || chat.customerName || chat.name || 'Unknown',
                lastMessage: chat.lastMessage || chat.message || 'No messages',
                time: chat.time || chat.timestamp || 'Just now',
                unread: chat.unread || chat.unreadCount || 0,
            }));
        }
        
        // Fallback data if API fails
        return [
            {
                id: 'c1',
                name: 'Sample Buyer',
                lastMessage: 'Welcome to the platform!',
                time: 'Just now',
                unread: 1,
            }
        ];
    } catch (error) {
        console.error('Error fetching vendor chats:', error);
        return [
            {
                id: 'c1',
                name: 'Sample Buyer',
                lastMessage: 'Welcome to the platform!',
                time: 'Just now',
                unread: 1,
            }
        ];
    }
};

/**
 * Get vendor profile
 */
export const fetchVendorProfile = async (id) => {
    try {
        const endpoint = `/protohub/api/vendor/profile/${id}`;
        const data = await apiCall(endpoint).catch(() => null);
        
        if (data) {
            return {
                name: data.name || data.vendorName || 'Vendor',
                location: data.location || data.city || 'N/A',
                rating: data.rating || 0,
                reviews: data.reviews || data.reviewCount || 0,
                memberSince: data.memberSince || data.createdAt || '2024',
                id: id,
            };
        }
        
        // Fallback vendor data
        return {
            name: 'Veltrix Electronics Pvt Ltd',
            location: 'Vizg, AP',
            rating: 4.8,
            reviews: 142,
            memberSince: '2023',
            id: id,
        };
    } catch (error) {
        console.error('Error fetching vendor profile:', error);
        return {
            name: 'Veltrix Electronics Pvt Ltd',
            location: 'Vizg, AP',
            rating: 4.8,
            reviews: 142,
            memberSince: '2023',
            id: id,
        };
    }
};

/**
 * Fetch all vendor data in parallel
 */
export const fetchAllVendorData = async (vendorId) => {
    const [
        vendorProfile,
        statsData,
        machinesData,
        ordersData,
        chatsData,
        allVendorsData,
    ] = await Promise.allSettled([
        fetchVendorProfile(vendorId),
        fetchVendorDashboard(vendorId),
        fetchVendorMachines(vendorId),
        fetchVendorBookings(vendorId),
        fetchVendorChats(vendorId),
        fetchAllVendorsDashboard(),
    ]);

    return {
        vendor: vendorProfile.status === 'fulfilled' ? vendorProfile.value : null,
        stats: statsData.status === 'fulfilled' ? statsData.value : null,
        machines: machinesData.status === 'fulfilled' ? machinesData.value : [],
        orders: ordersData.status === 'fulfilled' ? ordersData.value : [],
        chats: chatsData.status === 'fulfilled' ? chatsData.value : [],
        allVendorStats: allVendorsData.status === 'fulfilled' ? allVendorsData.value : null,
    };
};