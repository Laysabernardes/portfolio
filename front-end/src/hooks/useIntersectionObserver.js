import { useState, useEffect, useRef } from "react";

const useIntersectionObserver = ({
    threshold = 0.15,
    rootMargin = "0px",
    once = true,
} = {}) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const node = elementRef.current;
        if (!node) return undefined;

        if (typeof IntersectionObserver === "undefined") {
            setIsVisible(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (once) {
                        observer.unobserve(node);
                    }
                } else if (!once) {
                    setIsVisible(false);
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(node);

        return () => {
            observer.disconnect();
        };
    }, [threshold, rootMargin, once]);

    return [elementRef, isVisible];
};

export default useIntersectionObserver;
