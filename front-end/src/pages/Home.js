import React from "react";
import Header from "../components/common/Header/Header.js";
import Presentation from "../components/sections/Presentation/Presentation.js";
import About from "../components/sections/About/About.js";
import Experience from "../components/sections/Experience/Experience.js";
import Technologies from "../components/sections/Technologies/Technologies.js";
import Projects from "../components/sections/Projects/Projects.js";
import Education from "../components/sections/Education/Education.js";
import Footer from "../components/common/Footer/Footer.js";
import IntroLoader from "../components/shared/IntroLoader/IntroLoader.jsx";
import FolderDivider from "../components/shared/FolderDivider/FolderDivider.jsx";
import SectionDivider from "../components/shared/SectionDivider/SectionDivider.jsx";
import { useContent } from "../context/ContentContext";

const Home = () => {
    const { content, isLoadingContent } = useContent();

    return (
        <div>
            <IntroLoader
                isReady={!isLoadingContent}
                brandName={content.profile?.name || "Laysa Bernardes"}
            />
            <Header />
            <main>
                <section id="inicio">
                    <Presentation />
                </section>
                <section id="sobre">
                    <About />
                </section>
                <section id="experiencia">
                    <Experience />
                </section>
                <FolderDivider />
                <section id="projetos">
                    <Projects />
                </section>
                <SectionDivider variant="projects-to-skills" />
                <section id="skills">
                    <Technologies />
                </section>
                <SectionDivider variant="skills-to-edu" />
                <section id="formacao">
                    <Education />
                </section>
                <SectionDivider variant="edu-to-footer" />
            </main>
            <section id="contato">
                <Footer />
            </section>
        </div>
    );
};

export default Home;
