import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://gandom-backend-staging-ceczf2h4bac5eufa.swedencentral-01.azurewebsites.net",
    headers: {
        "Content-Type": "application/json",
    },
});

const getResponseText = (value) => {
    if (typeof value === "string") return value;
    if (Array.isArray(value)) return value.map(getResponseText).join(" ");
    if (value && typeof value === "object") {
        return Object.values(value).map(getResponseText).join(" ");
    }
    return "";
};

const clearAuthentication = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("userProfile");
    localStorage.removeItem("isGuest");
};

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");
        const isGuest = localStorage.getItem("isGuest") === "true";

        const isPublicEndpoint =
            config.url && (
                config.url.includes("/api/products/") ||
                config.url.includes("/api/delivery/slots/") ||
                config.url.includes("/api/accounts/login/") ||
                config.url.includes("/api/accounts/register/") ||
                config.url.includes("/api/subscriptions/")
            );

        if (token && !isGuest && !isPublicEndpoint) {
            config.headers = config.headers || {};
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const responseText = getResponseText(error.response?.data).toLowerCase();
        const isInvalidToken =
            responseText.includes("given token not valid for any token type") ||
            responseText.includes("token_not_valid");

        const isLoginRequest =
            originalRequest?.url?.includes("/api/accounts/login/");

        const isRefreshRequest =
            originalRequest?.url?.includes("/api/accounts/token/refresh/");

        if (
            isInvalidToken &&
            (error.response?.status !== 401 || originalRequest?._retry) &&
            (localStorage.getItem("accessToken") || localStorage.getItem("userProfile"))
        ) {
            clearAuthentication();
            if (window.location.pathname !== "/login") {
                window.location.assign("/login");
            }
            return Promise.reject(error);
        }

        if (
            error.response?.status === 401 &&
            !isLoginRequest &&
            !isRefreshRequest &&
            !originalRequest?._retry
        ) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem("refreshToken");

            if (refreshToken) {
                try {
                    const response = await axios.post(
                        `${api.defaults.baseURL}/api/accounts/token/refresh/`,
                        { refresh: refreshToken },
                        {
                            headers: {
                                "Content-Type": "application/json",
                            },
                        }
                    );

                    const newAccessToken = response.data.access;

                    localStorage.setItem("accessToken", newAccessToken);

                    originalRequest.headers =
                        originalRequest.headers || {};

                    originalRequest.headers["Authorization"] =
                        `Bearer ${newAccessToken}`;

                    return api(originalRequest);

                } catch (refreshError) {
                    console.error("Token refresh failed:", refreshError);
                }
            }

            // Refresh failed or refresh token is unavailable
            clearAuthentication();
            window.location.assign("/login");
        }

        return Promise.reject(error);
    }
);



// products and categories service api
export const productService = {

    getAll: async () => {
        const response = await api.get("/api/products/");
        return response.data;
    },

    getBySlug: async (slug) => {
        const response = await api.get(`/api/products/${slug}/`);
        return response.data;
    }
};

// delivery slots service api
export const deliveryService = {
    getSlots: async (date) => {
        const response = await api.get(`/api/delivery/slots/?date=${date}`);
        return response.data;
    }
};

// Authentication service api
export const authService = {
    login: async (email, password) => {
        const response = await api.post("/api/accounts/login/", { email, password });
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post("/api/accounts/register/", userData);
        return response.data;
    }
};

// Saved address service api
export const addressService = {
    getSavedAddress: async () => {
        const response = await api.get("/api/accounts/address/");
        return response.data;
    },
    updateSavedAddress: async (addressData) => {
        const response2 = await api.patch("/api/accounts/address/", addressData);
        return response2.data;
    }
};

// Order management service api
export const orderService = {
    createOrder: async (orderData) => {
        const response = await api.post("/api/orders/create/", orderData);
        return response.data;
    }
};

// Subscription request service
export const subscriptionService = {
    create: async (subscriptionData) => {
        const response = await api.post("/api/subscriptions/", subscriptionData);
        return response.data;
    }
};

// Payment service api
export const paymentService = {
    createPayment: async (paymentData) => {
        const response = await api.post("/api/payments/create/", paymentData);
        return response.data;
    },
    checkPaymentStatus: async (paymentData) => {
        const response = await api.post("/api/payments/status/", paymentData);
        return response.data;
    }
};

export default api;