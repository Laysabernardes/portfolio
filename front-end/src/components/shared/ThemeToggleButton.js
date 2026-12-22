import React from "react";
import "./ThemeToggleButton.css";
import { sun, moon } from "../../assets/images.js";
import { useTheme } from "../../context/ThemeContext";

function ThemeToggleButton({ onThemeChange, id = "darkmode-toggle" }) {
    const { isDarkTheme, toggleTheme } = useTheme();

    const handleChange = () => {
        const nextState = !isDarkTheme;
        toggleTheme();
        if (typeof onThemeChange === "function") {
            onThemeChange(nextState);
        }
    };

    return (
        <div className="theme-toggle">
            <input
                className="theme-toggle-input"
                type="checkbox"
                id={id}
                checked={isDarkTheme}
                onChange={handleChange}
                aria-label={isDarkTheme ? "Ativar tema claro" : "Ativar tema escuro"}
            />
            <label className="theme-toggle-label" htmlFor={id}>
                <img src={sun} alt="" aria-hidden="true" className="theme-toggle-icon sun" />
                <img src={moon} alt="" aria-hidden="true" className="theme-toggle-icon moon" />
            </label>
        </div>
    );
}

export default ThemeToggleButton;
