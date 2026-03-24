import api from "./axiosConfig";

const BASE_URL = "/orders";

/* Checkout / Place Order */
export const checkout = async () => {
    try {
        const res = await api.post(`${BASE_URL}/checkout`);
        return res.data;
    } catch (error) {
        console.error("Checkout API error:", error);
        throw error;
    }
};

/* Get all orders */
export const getOrders = async () => {
    try {
        const res = await api.get(BASE_URL);
        return res.data;
    } catch (error) {
        console.error("Get orders API error:", error);
        throw error;
    }
};

/* Get order by ID (optional future feature) */
export const getOrderById = async (orderId) => {
    try {
        const res = await api.get(`${BASE_URL}/${orderId}`);
        return res.data;
    } catch (error) {
        console.error("Get order by ID API error:", error);
        throw error;
    }
};