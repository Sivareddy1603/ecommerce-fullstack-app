import api from "./axiosConfig";

const BASE_URL = "/products";

/* Get all products with pagination */
export const getAllProducts = (page = 0) => {
    return api.get(`${BASE_URL}?page=${page}`);
};

/* Get products by category with pagination */
export const getProductsByCategory = (categoryId, page = 0) => {
    return api.get(`${BASE_URL}/category/${categoryId}?page=${page}`);
};

/* Get single product by ID */
export const getProductById = (id) => {
    return api.get(`${BASE_URL}/${id}`);
};

/* Add new product (supports image upload) */
export const addProduct = (formData) => {
    return api.post(BASE_URL, formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    });
};

/* Update product */
export const updateProduct = (id, product) => {
    return api.put(`${BASE_URL}/${id}`, product);
};

/* Delete product */
export const deleteProduct = (id) => {
    return api.delete(`${BASE_URL}/${id}`);
};