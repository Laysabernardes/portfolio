import api from "./api";

export const getTechnologies = async () => {
    const { data } = await api.get("/tec");
    return Array.isArray(data) ? data : [];
};

export const getTechnologiesByCategory = async (category) => {
    const { data } = await api.get(`/tec/categoria/${encodeURIComponent(category)}`);
    return Array.isArray(data) ? data : [];
};

export const createTechnology = async (payload) => {
    const { data } = await api.post("/tec", payload);
    return data;
};

export const updateTechnology = async (id, payload) => {
    const { data } = await api.patch(`/tec/${id}`, payload);
    return data;
};

export const deleteTechnologyById = async (id) => {
    const { data } = await api.delete(`/tec/id/${id}`);
    return data;
};

export const deleteTechnologyByName = async (name) => {
    const { data } = await api.delete(`/tec/${encodeURIComponent(name)}`);
    return data;
};
