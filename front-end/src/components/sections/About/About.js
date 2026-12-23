import React from "react";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import { useContent } from "../../../context/ContentContext";
import "./About.css";

function About() {
    const { content } = useContent();
    const { profile, pillars, sectionHeaders } = content;
    const header = sectionHeaders?.about || {};

    return (
        <div className="statement-band">
            <div className="v2-container">
                <AnimatedSection>
                    <div className="statement-header">
                        <span className="statement-eyebrow">
                            {header.eyebrow || "Sobre Mim"}
                        </span>
                        <h2 className="statement-title">
                            {header.title ||
                                profile.headline ||
                                "Qualidade, modelagem e visão de negócio em dados"}
                        </h2>
                        <p className="statement-summary">{profile.summary}</p>
                    </div>

                    {Array.isArray(pillars) && pillars.length > 0 && (
                        <div className="pillar-blocks">
                            {pillars.map((pillar, idx) => (
                                <article
                                    className={`pillar-block pillar-block-${(idx % 4) + 1}`}
                                    key={`${pillar.title}-${idx}`}
                                >
                                    <span className="pillar-block-code">
                                        {pillar.code || String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="pillar-block-title">{pillar.title}</h3>
                                    <p className="pillar-block-desc">{pillar.description}</p>
                                </article>
                            ))}
                        </div>
                    )}
                </AnimatedSection>
            </div>
        </div>
    );
}

export default About;
