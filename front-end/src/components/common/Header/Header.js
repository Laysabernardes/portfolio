import React, { useState, useEffect } from "react";
import { Curriculo } from "../../../assets/images.js";
import { NAV_ITEMS } from "../../../constants/portfolio.js";
import { useContent } from "../../../context/ContentContext";
import ThemeToggleButton from "../../shared/ThemeToggleButton.js";
import "./Header.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { content } = useContent();
    const { profile } = content;
    const resumeHref = profile.resumeURL?.trim() || Curriculo;
    const isExternalResume = Boolean(profile.resumeURL?.trim());

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 18);
        const handleKeyDown = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const scrollToSection = (event, id) => {
        event.preventDefault();
        setMenuOpen(false);
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
            <nav className="nav" aria-label="Navegação principal">
                <a
                    href="#inicio"
                    onClick={(e) => scrollToSection(e, "inicio")}
                    className="header_brand_link"
                >
                    <svg
                        className="header_star"
                        viewBox="0 0 32 32"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                            fill="currentColor"
                        />
                    </svg>
                    <span className="header_titulo">Laysa</span>
                </a>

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
                        <li className="nav_cta_item">
                            <a
                                href={resumeHref}
                                download={!isExternalResume}
                                target={isExternalResume ? "_blank" : undefined}
                                rel={isExternalResume ? "noopener noreferrer" : undefined}
                                className="nav_cv_btn"
                            >
                                Currículo
                            </a>
                        </li>
                        <li className="nav_theme_item">
                            <ThemeToggleButton id="header-darkmode-toggle" />
                        </li>
                    </ul>
                </div>

                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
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
