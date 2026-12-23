import React from "react";
import { Link } from "react-router-dom";
import ThemeToggleButton from "../components/shared/ThemeToggleButton";
import "./NotFound.css";

const STARS = [
    { left: "6%", top: "18%", size: 22, delay: "0.2s" },
    { left: "14%", top: "54%", size: 12, delay: "1.5s" },
    { left: "22%", top: "24%", size: 14, delay: "2.4s" },
    { left: "32%", top: "12%", size: 10, delay: "3.2s" },
    { left: "68%", top: "16%", size: 16, delay: "0.8s" },
    { left: "78%", top: "30%", size: 12, delay: "2.1s" },
    { left: "86%", top: "20%", size: 24, delay: "1.1s" },
    { left: "92%", top: "52%", size: 13, delay: "3.6s" },
    { left: "18%", top: "70%", size: 16, delay: "2.9s" },
    { left: "80%", top: "68%", size: 18, delay: "0.5s" },
];

const NotFound = () => {
    return (
        <div className="nf-page">
            <header className="nf-topbar">
                <Link to="/" className="nf-brand">
                    <svg
                        className="nf-brand-star"
                        viewBox="0 0 32 32"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                            fill="currentColor"
                        />
                    </svg>
                    <span>Laysa</span>
                </Link>
                <ThemeToggleButton id="nf-darkmode-toggle" />
            </header>

            <div className="nf-aurora" aria-hidden="true">
                <span className="nf-aurora-blob nf-aurora-1" />
                <span className="nf-aurora-blob nf-aurora-2" />
                <span className="nf-shooting-star" />
            </div>

            {STARS.map((star, idx) => (
                <svg
                    key={idx}
                    className="nf-star"
                    style={{
                        left: star.left,
                        top: star.top,
                        width: star.size,
                        height: star.size,
                        animationDelay: star.delay,
                    }}
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                        fill="currentColor"
                    />
                </svg>
            ))}

            <main className="nf-content">
                <span className="nf-code" aria-hidden="true">
                    404
                </span>
                <h1>Ops! Página não encontrada.</h1>
                <p>
                    O endereço que você procurou não existe ou foi movido. Que tal voltar ao
                    início e explorar os projetos?
                </p>
                <div className="nf-actions">
                    <Link to="/" className="nf-btn nf-btn-primary">
                        Voltar ao Portfólio
                    </Link>
                </div>
            </main>

            <div className="nf-waves" aria-hidden="true">
                <svg
                    className="nf-wave-svg nf-wave-back"
                    viewBox="0 0 1440 160"
                    preserveAspectRatio="none"
                >
                    <path d="M0 90 C 280 18, 560 140, 880 68 C 1140 12, 1300 96, 1440 52 L1440 160 L0 160 Z" />
                </svg>
                <svg
                    className="nf-wave-svg nf-wave-front"
                    viewBox="0 0 1440 160"
                    preserveAspectRatio="none"
                >
                    <path d="M0 108 C 260 152, 540 54, 860 98 C 1120 134, 1290 66, 1440 96 L1440 160 L0 160 Z" />
                </svg>
            </div>
        </div>
    );
};

export default NotFound;
