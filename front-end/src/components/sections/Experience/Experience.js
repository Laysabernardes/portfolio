import React from "react";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import { useContent } from "../../../context/ContentContext";
import { renderEditorialTitle } from "../../../utils/formatTitle";
import "./Experience.css";

function Experience() {
    const { content } = useContent();
    const experiences = Array.isArray(content.experiences) ? content.experiences : [];
    const header = content.sectionHeaders?.experience || {};

    return (
        <div className="v2-section">
            <div className="v2-container">
                <AnimatedSection>
                    <div className="v2-section-header v2-section-header-center">
                        <span className="v2-eyebrow">{header.eyebrow || "Trajetória"}</span>
                        <h2 className="v2-section-title">
                            {renderEditorialTitle(header.title || "Experiência Profissional")}
                        </h2>
                        {header.subtitle && (
                            <p className="v2-section-subtitle">{header.subtitle}</p>
                        )}
                    </div>

                    <div className="exp-timeline">
                        {experiences.map((exp, index) => (
                            <article className="exp-item" key={`${exp.company}-${exp.role}-${index}`}>
                                <div className="exp-marker" aria-hidden="true">
                                    <span className={`exp-dot ${index === 0 ? "current" : ""}`} />
                                    {index < experiences.length - 1 && <span className="exp-line" />}
                                </div>

                                <div className="exp-card">
                                    <div className="exp-card-top">
                                        <div>
                                            <h3 className="exp-role">{exp.role}</h3>
                                            <p className="exp-company">
                                                {exp.company}
                                                {exp.mode ? (
                                                    <>
                                                        {" "}
                                                        · <span>{exp.mode}</span>
                                                    </>
                                                ) : null}
                                            </p>
                                        </div>
                                        <span className="exp-period">{exp.period}</span>
                                    </div>

                                    {exp.summary && <p className="exp-summary">{exp.summary}</p>}

                                    {Array.isArray(exp.bullets) && exp.bullets.length > 0 && (
                                        <ul className="exp-bullets">
                                            {exp.bullets.map((bullet, bIdx) => (
                                                <li key={`${bIdx}-${bullet.slice(0, 12)}`}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )}

                                    {exp.highlight && (
                                        <span className="exp-highlight">{exp.highlight}</span>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </div>
    );
}

export default Experience;
