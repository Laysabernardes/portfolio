import api from "./api";

export const loginRequest = async (email, password) => {
    const { data } = await api.post("/auth", { email, password });
    return data;
};

export const getCurrentUser = async () => {
    const { data } = await api.get("/user/me");
    return data;
};
