// const TICKET_API_BASE_URL = "http://staging.maamaas.com:8080/protohub/support/ticket";

// // Hardcoded per current requirements — swap for the logged-in expert's id later.
// const EXPERT_ID = 1;
// const USER_TYPE = "INNOVATOR";

// /**
//  * Creates a support ticket via the backend API.
//  *
//  * @param {Object} params
//  * @param {string} params.subject
//  * @param {string} params.message
//  * @param {"MACHINE_ISSUE"|"SOFTWARE"|"BILLING"|"BOOKING"|"ACCESS"|"OTHER"} params.category
//  * @param {"LOW"|"MEDIUM"|"HIGH"} params.priority
//  * @returns {Promise<Object>} the created ticket as returned by the API
//  */
// export async function createSupportTicket({ subject, message, category, priority }) {
//     const now = new Date().toISOString();

//     const payload = {
//         expertId: EXPERT_ID,
//         userType: USER_TYPE,
//         subject,
//         message,
//         category,
//         priority,
//         status: "OPEN",
//         createdAt: now,
//         updatedAt: now,
//     };

//     const response = await fetch(TICKET_API_BASE_URL, {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//     });

//     if (!response.ok) {
//         let errorMessage = `Failed to raise ticket (status ${response.status})`;
//         try {
//             const errorBody = await response.json();
//             errorMessage = errorBody?.message || errorMessage;
//         } catch {
//             // response wasn't JSON — fall back to the generic message above
//         }
//         throw new Error(errorMessage);
//     }

//     return response.json();
// }

// /**
//  * Fetches all support tickets raised against a given expert.
//  *
//  * @param {number} [expertId] defaults to the hardcoded EXPERT_ID
//  * @returns {Promise<Array<Object>>} the raw list of tickets as returned by the API
//  */
// export async function getExpertTickets(expertId = EXPERT_ID) {
//     const response = await fetch(`${TICKET_API_BASE_URL}/expert/${expertId}`, {
//         method: "GET",
//         headers: {
//             Accept: "application/json",
//         },
//     });
//     console.log(localStorage);

//     if (!response.ok) {
//         let errorMessage = `Failed to load tickets (status ${response.status})`;
//         try {
//             const errorBody = await response.json();
//             errorMessage = errorBody?.message || errorMessage;
//         } catch {
//             // response wasn't JSON — fall back to the generic message above
//         }
//         throw new Error(errorMessage);
//     }

//     return response.json();
// }



// src/service/Vendorservisefile/suportservises.jsx



const TICKET_API_BASE_URL = "http://staging.maamaas.com:8080/protohub/support/ticket";

/**
 * Gets the current user's information from localStorage
 * Returns the appropriate ID and user type based on role
 */
function getUserInfo() {
    const user = localStorage.getItem('user');
    const role = localStorage.getItem('role');
    
    if (!user || !role) {
        throw new Error("User not logged in. Please login again.");
    }
    
    try {
        const userData = JSON.parse(user);
        
        // Determine which ID and user type based on role
        let userId = null;
        let userType = null;
        
        if (role === 'user') {
            userId = localStorage.getItem('userId');
            userType = 'INNOVATOR';
        } else if (role === 'vendor') {
            userId = localStorage.getItem('vendorId');
            userType = 'VENDOR';
        } else if (role === 'admin') {
            userId = localStorage.getItem('adminId');
            userType = 'ADMIN';
        } else if (role === 'expert') {
            userId = localStorage.getItem('expertId');
            userType = 'EXPERT';
        }
        
        if (!userId) {
            throw new Error(`User ID not found for role: ${role}`);
        }
        
        return { 
            userId: parseInt(userId), 
            userType, 
            role,
            name: userData.name,
            email: userData.email
        };
    } catch (error) {
        throw new Error("Invalid user data. Please login again.");
    }
}

/**
 * Creates a support ticket via the backend API.
 * Dynamically uses the correct ID and user type based on logged-in user.
 */
export async function createSupportTicket({ subject, message, category, priority }) {
    const { userId, userType } = getUserInfo();
    
    console.log("Creating ticket with:", { userId, userType });

    const now = new Date().toISOString();

    const payload = {
        userId: userType === 'INNOVATOR' ? userId : 0,
        vendorId: userType === 'VENDOR' ? userId : 0,
        expertId: userType === 'EXPERT' ? userId : 0,
        userType: userType,
        subject: subject,
        message: message,
        category: category || "OTHER",
        priority: priority || "LOW",
        status: "OPEN",
        assignedTo: null,
        createdAt: now,
        updatedAt: now,
    };

    console.log("Ticket payload:", payload);

    const response = await fetch(TICKET_API_BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        let errorMessage = `Failed to raise ticket (status ${response.status})`;
        try {
            const errorBody = await response.json();
            errorMessage = errorBody?.message || errorMessage;
        } catch {
            // response wasn't JSON — fall back to the generic message above
        }
        throw new Error(errorMessage);
    }

    return response.json();
}

/**
 * Fetches all support tickets based on the logged-in user's role.
 * Uses the appropriate endpoint based on user type.
 */
export async function getExpertTickets() {
    const { userId, userType } = getUserInfo();
    
    console.log("Fetching tickets for:", { userId, userType });

    let endpoint;
    switch (userType) {
        case 'INNOVATOR':
            endpoint = `${TICKET_API_BASE_URL}/user/${userId}`;
            break;
        case 'VENDOR':
            endpoint = `${TICKET_API_BASE_URL}/vendor/${userId}`;
            break;
        case 'EXPERT':
            endpoint = `${TICKET_API_BASE_URL}/expert/${userId}`;
            break;
        case 'ADMIN':
            // For admin, maybe get all tickets or use a different endpoint
            endpoint = `${TICKET_API_BASE_URL}/getall`;
            break;
        default:
            throw new Error(`Unsupported user type: ${userType}`);
    }

    console.log("Fetching from endpoint:", endpoint);

    const response = await fetch(endpoint, {
        method: "GET",
        headers: {
            Accept: "application/json",
        },
    });

    if (!response.ok) {
        let errorMessage = `Failed to load tickets (status ${response.status})`;
        try {
            const errorBody = await response.json();
            errorMessage = errorBody?.message || errorMessage;
        } catch {
            // response wasn't JSON — fall back to the generic message above
        }
        throw new Error(errorMessage);
    }

    return response.json();
}

/**
 * Updates a support ticket's status
 */
export async function updateSupportTicketStatus(ticketId, status) {
    const { userId, userType } = getUserInfo();
    
    const response = await fetch(`${TICKET_API_BASE_URL}/status/${ticketId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            status: status,
            updatedBy: userId,
            userType: userType
        }),
    });

    if (!response.ok) {
        let errorMessage = `Failed to update ticket status (status ${response.status})`;
        try {
            const errorBody = await response.json();
            errorMessage = errorBody?.message || errorMessage;
        } catch {
            // response wasn't JSON — fall back to the generic message above
        }
        throw new Error(errorMessage);
    }

    return response.json();
}