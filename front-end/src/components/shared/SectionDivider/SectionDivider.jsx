import React from "react";
import "./SectionDivider.css";

const StarIcon = ({ className = "" }) => (
    <svg
        className={`sec-div-star ${className}`}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
    >
        <path
            d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
            fill="currentColor"
        />
    </svg>
);

const FOOTER_STARS = [
    { left: "3%", top: "18%", size: 14, delay: "0.2s", tone: "a" },
    { left: "7%", top: "48%", size: 9, delay: "1.6s", tone: "b" },
    { left: "11%", top: "12%", size: 18, delay: "0.9s", tone: "c" },
    { left: "16%", top: "36%", size: 11, delay: "2.8s", tone: "a" },
    { left: "21%", top: "14%", size: 8, delay: "3.9s", tone: "b" },
    { left: "26%", top: "28%", size: 16, delay: "1.1s", tone: "c" },
    { left: "31%", top: "8%", size: 10, delay: "4.2s", tone: "a" },
    { left: "36%", top: "42%", size: 13, delay: "2.1s", tone: "b" },
    { left: "41%", top: "16%", size: 19, delay: "0.5s", tone: "c" },
    { left: "46%", top: "32%", size: 9, delay: "3.4s", tone: "a" },
    { left: "51%", top: "10%", size: 15, delay: "1.8s", tone: "b" },
    { left: "56%", top: "40%", size: 12, delay: "2.6s", tone: "c" },
    { left: "61%", top: "14%", size: 10, delay: "4.5s", tone: "a" },
    { left: "66%", top: "26%", size: 18, delay: "0.7s", tone: "b" },
    { left: "71%", top: "8%", size: 11, delay: "3.1s", tone: "c" },
    { left: "76%", top: "38%", size: 14, delay: "1.4s", tone: "a" },
    { left: "81%", top: "16%", size: 9, delay: "2.9s", tone: "b" },
    { left: "85%", top: "30%", size: 17, delay: "0.4s", tone: "c" },
    { left: "90%", top: "12%", size: 12, delay: "3.7s", tone: "a" },
    { left: "94%", top: "40%", size: 15, delay: "1.9s", tone: "b" },
    { left: "97%", top: "18%", size: 9, delay: "2.3s", tone: "c" },
];

const SectionDivider = ({ variant = "soft-wave" }) => {
    if (variant === "metrics-to-about") {
        return (
            <div className="sec-div sec-div-metrics-about" aria-hidden="true">
                <div className="sec-div-clip">
                    <svg
                        className="sec-div-svg sec-div-drift-a"
                        viewBox="0 0 1440 90"
                        preserveAspectRatio="none"
                    >
                        <path
                            className="sec-div-fill-accent-soft"
                            d="M0 54 C 320 6, 620 82, 980 28 C 1180 -2, 1340 46, 1440 24 L1440 90 L0 90 Z"
                        />
                    </svg>
                    <svg
                        className="sec-div-svg sec-div-drift-b"
                        viewBox="0 0 1440 90"
                        preserveAspectRatio="none"
                    >
                        <path
                            className="sec-div-fill-statement"
                            d="M0 64 C 280 20, 620 86, 940 46 C 1170 18, 1330 58, 1440 38 L1440 90 L0 90 Z"
                        />
                    </svg>
                </div>
                <StarIcon className="sec-div-s1" />
                <StarIcon className="sec-div-s2" />
            </div>
        );
    }

    if (variant === "about-to-exp") {
        return (
            <div className="sec-div sec-div-about-exp" aria-hidden="true">
                <div className="sec-div-clip">
                    <svg
                        className="sec-div-svg sec-div-drift-b"
                        viewBox="0 0 1440 90"
                        preserveAspectRatio="none"
                    >
                        <path
                            className="sec-div-fill-accent-soft"
                            d="M0 44 C 300 88, 660 8, 990 54 C 1200 84, 1350 28, 1440 48 L1440 90 L0 90 Z"
                        />
                    </svg>
                    <svg
                        className="sec-div-svg sec-div-drift-a"
                        viewBox="0 0 1440 90"
                        preserveAspectRatio="none"
                    >
                        <path
                            className="sec-div-fill-fundo"
                            d="M0 56 C 280 18, 640 86, 1020 38 C 1230 12, 1360 54, 1440 40 L1440 90 L0 90 Z"
                        />
                    </svg>
                </div>
                <StarIcon className="sec-div-s3" />
                <StarIcon className="sec-div-s4" />
            </div>
        );
    }

    if (variant === "projects-to-skills") {
        return <div className="sec-div-hairline" aria-hidden="true" />;
    }

    if (variant === "exp-to-projects" || variant === "skills-to-projects") {
        return (
            <div className="sec-div sec-div-exp-proj" aria-hidden="true">
                <svg
                    className="sec-div-static-svg"
                    viewBox="0 0 1440 68"
                    preserveAspectRatio="none"
                >
                    {/* Corte diagonal arquitetônico limpo com filete sutil */}
                    <path
                        className="sec-div-fill-soft"
                        d="M0 54 L1440 12 L1440 68 L0 68 Z"
                    />
                    <path
                        className="sec-div-diagonal-accent"
                        d="M0 54 L1440 12"
                        fill="none"
                        strokeWidth="2"
                    />
                </svg>
            </div>
        );
    }

    if (variant === "skills-to-edu" || variant === "projects-to-edu") {
        return (
            <div className="sec-div sec-div-skills-edu" aria-hidden="true">
                <svg
                    className="sec-div-static-svg"
                    viewBox="0 0 1440 72"
                    preserveAspectRatio="none"
                >
                    {/* Arco editorial único e limpo */}
                    <path
                        className="sec-div-fill-fundo"
                        d="M0 64 Q 720 0 1440 64 L1440 72 L0 72 Z"
                    />
                </svg>
                <StarIcon className="sec-div-arc-star" />
            </div>
        );
    }

    return (
        <div className="sec-div sec-div-edu-footer" aria-hidden="true">
            <div className="sec-div-clip">
                <svg
                    className="sec-div-svg sec-div-drift-a"
                    viewBox="0 0 1440 96"
                    preserveAspectRatio="none"
                >
                    <path
                        className="sec-div-fill-accent-soft"
                        d="M0 58 C 300 10, 680 86, 1060 32 C 1260 6, 1380 46, 1440 32 L1440 96 L0 96 Z"
                    />
                </svg>
                <svg
                    className="sec-div-svg sec-div-drift-b"
                    viewBox="0 0 1440 96"
                    preserveAspectRatio="none"
                >
                    <path
                        className="sec-div-fill-footer"
                        d="M0 68 C 320 24, 660 88, 1040 48 C 1250 26, 1360 60, 1440 46 L1440 96 L0 96 Z"
                    />
                </svg>
            </div>
            {FOOTER_STARS.map((star, idx) => (
                <svg
                    key={idx}
                    className={`sec-div-star sec-div-footer-star sec-div-fstar-${star.tone} ${
                        idx % 3 === 1 ? "hide-mobile" : ""
                    }`}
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
        </div>
    );
};

export default SectionDivider;
