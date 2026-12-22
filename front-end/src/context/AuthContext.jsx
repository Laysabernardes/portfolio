import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { loginRequest } from "../services/authService";
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from "../services/api";

const AuthContext = createContext(null);

const readStoredUser = () => {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => {
        try {
            return localStorage.getItem(TOKEN_STORAGE_KEY);
        } catch {
            return null;
        }
    });
    const [user, setUser] = useState(readStoredUser);

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);
        try {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(USER_STORAGE_KEY);
        } catch {
            // Ignora falhas de armazenamento
        }
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => logout();
        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
    }, [logout]);

    const login = useCallback(async (email, password) => {
        const data = await loginRequest(email, password);
        if (!data?.token) {
            throw new Error("Resposta de autenticação inválida.");
        }
        setToken(data.token);
        const userInfo = data.user || { email };
        setUser(userInfo);
        try {
            localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userInfo));
        } catch {
            // Ignora falhas de armazenamento
        }
        return data;
    }, []);

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated: Boolean(token),
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth deve ser usado dentro de um AuthProvider.");
    }
    return context;
}
