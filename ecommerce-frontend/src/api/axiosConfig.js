import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
        "Content-Type": "application/json"
    }
});

/* Attach JWT token to every request */
api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config;

    },
    (error) => {
        return Promise.reject(error);
    }
);

/* Global response error handling */
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {

        if (error.response) {

            const status = error.response.status;

            if (status === 401) {

                console.error("Unauthorized - login required");

                localStorage.removeItem("token");

                window.location.href = "/login";
            }

            if (status === 403) {

                console.error("Forbidden request - token invalid");

            }

            if (status === 500) {

                console.error("Server error");

            }

        } else {

            console.error("Network error", error);

        }

        return Promise.reject(error);
    }
);

export default api;