import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [isDarkTheme, setIsDarkTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") === "dark";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        document.body.classList.toggle("dark-theme", isDarkTheme);
        try {
            localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
        } catch {
            // Ignora falhas de armazenamento
        }
    }, [isDarkTheme]);

    const toggleTheme = useCallback(() => {
        setIsDarkTheme((prev) => !prev);
    }, []);

    return (
        <ThemeContext.Provider value={{ isDarkTheme, setIsDarkTheme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme deve ser usado dentro de um ThemeProvider.");
    }
    return context;
}
