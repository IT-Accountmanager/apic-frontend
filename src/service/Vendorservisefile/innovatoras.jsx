// src/service/innovatoras.jsx
import axios from "axios";

const BASE_URL = "http://staging.maamaas.com:8080/protohub/api";

// Fetches all support tickets — used to populate the Support dashboard
export const getSupportTickets = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/support/ticket/getall`);
        return response.data;
    } catch (error) {
        console.error("Error fetching support tickets:", error);
        throw error;
    }
};

// Updates a support ticket's status
// status must be one of: OPEN, IN_PROGRESS, RESOLVED, CLOSED
export const updateSupportTicketStatus = async (ticketId, status) => {
    try {
        const response = await axios.put(
            `${BASE_URL}/support/ticket/status/${ticketId}`,
            null,
            { params: { status } }
        );
        return response.data;
    } catch (error) {
        console.error("Error updating support ticket status:", error);
        throw error;
    }
};