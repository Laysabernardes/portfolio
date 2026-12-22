import React from "react";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import "./animated.css";

const AnimatedSection = ({ children, threshold = 0.12 }) => {
    const [ref, isVisible] = useIntersectionObserver({ threshold, once: true });

    return (
        <div
            ref={ref}
            className={`animated-section ${isVisible ? "visible" : ""}`}
        >
            {children}
        </div>
    );
};

export default AnimatedSection;
