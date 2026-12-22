import React, { useState, useEffect } from "react";
import Header from "../components/common/Header/Header.js";
import Presentation from "../components/sections/Presentation/Presentation.js";
import Technologies from "../components/sections/Technologies/Technologies.js";
import Projects from "../components/sections/Projects/Projects.js";
import Footer from "../components/common/Footer/Footer.js";
import Loader from "../components/shared/Loader/Loader.js";
import Welcome from "../components/sections/Welcome/Welcome.js";

const WELCOME_SEEN_KEY = "portfolio_welcome_seen";

const Home = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isWelcomeVisible, setIsWelcomeVisible] = useState(() => {
        try {
            return sessionStorage.getItem(WELCOME_SEEN_KEY) !== "true";
        } catch {
            return true;
        }
    });

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), isWelcomeVisible ? 1200 : 400);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleEnter = () => {
        setIsWelcomeVisible(false);
        try {
            sessionStorage.setItem(WELCOME_SEEN_KEY, "true");
        } catch {
            // Ignora falhas de armazenamento
        }
    };

    if (isLoading) return <Loader />;

    return (
        <div>
            {isWelcomeVisible ? (
                <Welcome onEnter={handleEnter} />
            ) : (
                <>
                    <Header />
                    <main>
                        <section id="presentation">
                            <Presentation />
                        </section>
                        <section id="technologies">
                            <Technologies />
                        </section>
                        <section id="projects">
                            <Projects />
                        </section>
                    </main>
                    <section id="contact">
                        <Footer />
                    </section>
                </>
            )}
        </div>
    );
};

export default Home;
