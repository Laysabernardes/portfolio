import axios from "axios";

const rawBaseUrl =
    process.env.REACT_APP_API_URL || "https://portfolio-37lf.onrender.com";
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, "");

export const TOKEN_STORAGE_KEY = "portfolio_admin_token";
export const USER_STORAGE_KEY = "portfolio_admin_user";

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 15000,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(USER_STORAGE_KEY);
            window.dispatchEvent(new Event("auth:unauthorized"));
        }
        return Promise.reject(error);
    }
);

export default api;
