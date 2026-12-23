export const CACHE_KEYS = {
    content: "portfolio_cache_content",
    projects: "portfolio_cache_projects",
    technologies: "portfolio_cache_technologies",
};

export const readCache = (key) => {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return null;
        return JSON.parse(raw);
    } catch {
        return null;
    }
};

export const writeCache = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {
        // Ignora limites de armazenamento ou modo privado
    }
};
