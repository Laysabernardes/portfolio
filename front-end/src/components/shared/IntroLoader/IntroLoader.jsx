import React, { useEffect, useState } from "react";
import "./IntroLoader.css";

const SESSION_KEY = "portfolio_intro_seen";
const MIN_DURATION_MS = 950;
const MAX_DURATION_MS = 2200;
const EXIT_ANIMATION_MS = 520;

const IntroLoader = ({ isReady = false, brandName = "Laysa Bernardes" }) => {
    const [shouldShow, setShouldShow] = useState(() => {
        try {
            return sessionStorage.getItem(SESSION_KEY) !== "true";
        } catch {
            return false;
        }
    });
    const [isExiting, setIsExiting] = useState(false);
    const [minTimePassed, setMinTimePassed] = useState(false);
    const [maxTimeReached, setMaxTimeReached] = useState(false);

    useEffect(() => {
        if (!shouldShow) return undefined;

        const minTimer = setTimeout(() => setMinTimePassed(true), MIN_DURATION_MS);
        const maxTimer = setTimeout(() => setMaxTimeReached(true), MAX_DURATION_MS);

        return () => {
            clearTimeout(minTimer);
            clearTimeout(maxTimer);
        };
    }, [shouldShow]);

    useEffect(() => {
        if (!shouldShow || isExiting) return;

        const canClose = (minTimePassed && isReady) || maxTimeReached;
        if (!canClose) return;

        setIsExiting(true);
        try {
            sessionStorage.setItem(SESSION_KEY, "true");
        } catch {
            // Ignora falhas de armazenamento
        }
    }, [shouldShow, isExiting, minTimePassed, isReady, maxTimeReached]);

    useEffect(() => {
        if (!isExiting) return undefined;
        const hideTimer = setTimeout(() => setShouldShow(false), EXIT_ANIMATION_MS);
        return () => clearTimeout(hideTimer);
    }, [isExiting]);

    if (!shouldShow) return null;

    return (
        <div
            className={`intro-loader ${isExiting ? "is-exiting" : ""}`}
            role="status"
            aria-live="polite"
            aria-label="Carregando portfólio"
        >
            <div className="intro-loader-inner">
                <svg
                    className="intro-sparkle"
                    viewBox="0 0 32 32"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                        fill="currentColor"
                    />
                </svg>
                <p className="intro-brand">{brandName}</p>
                <span className="intro-tag">Dados &amp; Analytics</span>
                <div className="intro-progress-track" aria-hidden="true">
                    <div className="intro-progress-bar" />
                </div>
            </div>
        </div>
    );
};

export default IntroLoader;
