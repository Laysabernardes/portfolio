import api from "./api";

export const getPortfolioContent = async () => {
    const { data } = await api.get("/content");
    return data;
};

export const updatePortfolioContent = async (payload) => {
    const { data } = await api.patch("/content", payload);
    return data;
};
