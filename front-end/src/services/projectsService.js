import api from "./api";

export const getProjects = async () => {
    const { data } = await api.get("/proj");
    return Array.isArray(data) ? data : [];
};

export const getProjectsByCategory = async (category) => {
    const { data } = await api.get(`/proj/categoria/${encodeURIComponent(category)}`);
    return Array.isArray(data) ? data : [];
};

export const createProject = async (payload) => {
    const { data } = await api.post("/proj", payload);
    return data;
};

export const updateProject = async (id, payload) => {
    const { data } = await api.patch(`/proj/${id}`, payload);
    return data;
};

export const deleteProject = async (id) => {
    const { data } = await api.delete(`/proj/${id}`);
    return data;
};
