import React, { useState } from "react";
import { useContent } from "../../../context/ContentContext";
import { Curriculo } from "../../../assets/images.js";
import "./Footer.css";

const Footer = () => {
    const [copied, setCopied] = useState(false);
    const { content } = useContent();
    const { profile } = content;
    const contactHeader = content.sectionHeaders?.contact || {};
    const currentYear = new Date().getFullYear();
    const resumeHref = profile.resumeURL?.trim() || Curriculo;
    const isExternalResume = Boolean(profile.resumeURL?.trim());

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <footer className="footer">
            <div className="v2-container">
                <div className="footer-cta-card">
                    <div className="footer-cta-text">
                        <span className="v2-eyebrow">
                            {contactHeader.eyebrow || "Contato"}
                        </span>
                        <h2>{contactHeader.title || "Vamos conversar sobre dados?"}</h2>
                        {contactHeader.subtitle && <p>{contactHeader.subtitle}</p>}
                    </div>

                    <div className="footer-cta-actions">
                        {profile.email && (
                            <button
                                type="button"
                                className="footer-btn footer-btn-primary"
                                onClick={handleCopyEmail}
                            >
                                {copied ? "E-mail copiado!" : profile.email}
                            </button>
                        )}
                        <div className="footer-btn-row">
                            {profile.linkedin && (
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-btn footer-btn-ghost"
                                >
                                    LinkedIn ↗
                                </a>
                            )}
                            {profile.github && (
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-btn footer-btn-ghost"
                                >
                                    GitHub ↗
                                </a>
                            )}
                            <a
                                href={resumeHref}
                                download={!isExternalResume}
                                target={isExternalResume ? "_blank" : undefined}
                                rel={isExternalResume ? "noopener noreferrer" : undefined}
                                className="footer-btn footer-btn-ghost"
                            >
                                Baixar CV
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copy">
                        &copy; {currentYear} {profile.name} ·{" "}
                        {profile.headerSubtitle || "Dados & Analytics"}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
