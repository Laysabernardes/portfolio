import React from "react";
import "./FolderDivider.css";

const FolderDivider = () => {
    const scrollToProjects = () => {
        const el = document.getElementById("projetos");
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="wave-divider" aria-hidden="true">
            <div className="wave-divider-clip">
                <svg
                    className="wave-divider-svg wave-divider-svg-back"
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    fill="none"
                >
                    <path
                        className="wave-divider-back"
                        d="M0 72 C 260 18, 520 108, 760 54 C 1020 -4, 1240 82, 1440 34 L1440 120 L0 120 Z"
                    />
                </svg>
                <svg
                    className="wave-divider-svg wave-divider-svg-front"
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                    fill="none"
                >
                    <path
                        className="wave-divider-front"
                        d="M0 64 C 240 112, 480 28, 720 62 C 980 98, 1220 26, 1440 70 L1440 120 L0 120 Z"
                    />
                </svg>
            </div>

            <button
                type="button"
                className="wave-divider-emblem"
                onClick={scrollToProjects}
                tabIndex={-1}
            >
                <svg
                    className="wave-divider-star"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                        fill="currentColor"
                    />
                </svg>
            </button>
        </div>
    );
};

export default FolderDivider;
