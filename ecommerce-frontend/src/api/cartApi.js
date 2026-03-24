import api from "./axiosConfig";

/* Add product to cart */
export const addToCart = async (productId, quantity = 1) => {
    try {

        const response = await api.post("/cart/add", null, {
            params: {
                productId: productId,
                quantity: quantity
            }
        });

        return response.data;

    } catch (error) {

        console.error("Add to cart error:", error);
        throw error;

    }
};


/* Get all cart items */
export const getCart = async () => {
    try {

        const response = await api.get("/cart");

        return response.data;

    } catch (error) {

        console.error("Get cart error:", error);
        throw error;

    }
};


/* Remove item from cart */
export const removeFromCart = async (cartItemId) => {
    try {

        const response = await api.delete(`/cart/remove/${cartItemId}`);

        return response.data;

    } catch (error) {

        console.error("Remove cart item error:", error);
        throw error;

    }
};


/* Increase quantity */
export const increaseQuantity = async (cartItemId) => {
    try {

        const response = await api.put(`/cart/increase/${cartItemId}`);

        return response.data;

    } catch (error) {

        console.error("Increase quantity error:", error);
        throw error;

    }
};


/* Decrease quantity */
export const decreaseQuantity = async (cartItemId) => {
    try {

        const response = await api.put(`/cart/decrease/${cartItemId}`);

        return response.data;

    } catch (error) {

        console.error("Decrease quantity error:", error);
        throw error;

    }
};