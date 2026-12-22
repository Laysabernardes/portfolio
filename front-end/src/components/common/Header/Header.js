import React, { useState, useEffect } from "react";
import { logoLight, logoDark } from "../../../assets/images.js";
import { PROFILE, NAV_ITEMS } from "../../../constants/portfolio.js";
import { useTheme } from "../../../context/ThemeContext";
import ThemeToggleButton from "../../shared/ThemeToggleButton.js";
import "./Header.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { isDarkTheme } = useTheme();

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const navToggle = () => {
        setMenuOpen((prev) => !prev);
    };

    const scrollToSection = (event, id) => {
        event.preventDefault();
        setMenuOpen(false);
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header className="site-header">
            <nav className="nav" aria-label="Navegação principal">
                <div className="header_container">
                    <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="header_brand_link"
                    >
                        <img
                            className="header_logo"
                            src={isDarkTheme ? logoDark : logoLight}
                            alt="Logo escrito LB em letra cursiva"
                        />
                        <span className="header_titulo">{PROFILE.shortName}</span>
                    </a>
                </div>

                <div className="nav_lista">
                    <ul className={`nav_menu ${menuOpen ? "nav_active" : ""}`}>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={(e) => scrollToSection(e, item.id)}
                                    className="nav_link"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li className="nav_theme_item">
                            <ThemeToggleButton id="header-darkmode-toggle" />
                        </li>
                    </ul>
                </div>

                <button
                    type="button"
                    onClick={navToggle}
                    className={`nav_toggler ${menuOpen ? "toggle" : ""}`}
                    aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
                    aria-expanded={menuOpen}
                >
                    <span className="line1"></span>
                    <span className="line2"></span>
                    <span className="line3"></span>
                </button>
            </nav>

            {menuOpen && (
                <div
                    className="nav_backdrop"
                    onClick={() => setMenuOpen(false)}
                    aria-hidden="true"
                />
            )}
        </header>
    );
}

export default Navbar;
