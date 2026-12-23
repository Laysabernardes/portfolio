import React from "react";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import { useContent } from "../../../context/ContentContext";
import { renderEditorialTitle } from "../../../utils/formatTitle";
import "./Education.css";

function Education() {
    const { content } = useContent();
    const education = Array.isArray(content.education) ? content.education : [];
    const certifications = Array.isArray(content.certifications)
        ? content.certifications
        : [];
    const community = Array.isArray(content.community) ? content.community : [];
    const header = content.sectionHeaders?.education || {};

    return (
        <div className="v2-section">
            <div className="v2-container">
                <AnimatedSection>
                    <div className="v2-section-header v2-section-header-center">
                        <span className="v2-eyebrow">{header.eyebrow || "Credenciais"}</span>
                        <h2 className="v2-section-title">
                            {renderEditorialTitle(
                                header.title || "Formação, Certificações & Comunidade"
                            )}
                        </h2>
                        {header.subtitle && (
                            <p className="v2-section-subtitle">{header.subtitle}</p>
                        )}
                    </div>

                    {education.length > 0 && (
                        <div className="edu-grid">
                            {education.map((item, idx) => (
                                <article className="edu-card" key={`${item.degree}-${idx}`}>
                                    <div className="edu-card-top">
                                        <span className="edu-status">{item.status}</span>
                                        <span className="edu-period">{item.period}</span>
                                    </div>
                                    <h3 className="edu-degree">{item.degree}</h3>
                                    <p className="edu-institution">{item.institution}</p>
                                    {item.details && <p className="edu-details">{item.details}</p>}
                                    {Array.isArray(item.tags) && item.tags.length > 0 && (
                                        <div className="edu-tags">
                                            {item.tags.map((tag, tIdx) => (
                                                <span key={`${tag}-${tIdx}`}>{tag}</span>
                                            ))}
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    )}

                    {(certifications.length > 0 || community.length > 0) && (
                        <div className="cred-secondary-grid">
                            {certifications.length > 0 && (
                                <div className="cred-panel">
                                    <h3 className="cred-panel-title">Certificações em Destaque</h3>
                                    <ul className="cred-list">
                                        {certifications.map((cert, idx) => (
                                            <li key={`${cert.title}-${idx}`}>
                                                <strong>
                                                    {cert.credentialURL ? (
                                                        <a
                                                            href={cert.credentialURL}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="cred-link"
                                                        >
                                                            {cert.title} ↗
                                                        </a>
                                                    ) : (
                                                        cert.title
                                                    )}
                                                </strong>
                                                <span>
                                                    {cert.issuer}
                                                    {cert.date ? ` · ${cert.date}` : ""}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {community.length > 0 && (
                                <div className="cred-panel">
                                    <h3 className="cred-panel-title">Comunidade &amp; Voluntariado</h3>
                                    <ul className="cred-list">
                                        {community.map((item, idx) => (
                                            <li key={`${item.event}-${idx}`}>
                                                <strong>
                                                    {item.event} — {item.role}
                                                </strong>
                                                <span>
                                                    {item.org}
                                                    {item.period ? ` · ${item.period}` : ""}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </AnimatedSection>
            </div>
        </div>
    );
}

export default Education;
