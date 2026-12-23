import React from "react";
import { fotoLight, fotoDark, Curriculo } from "../../../assets/images.js";
import { useTheme } from "../../../context/ThemeContext";
import { useContent } from "../../../context/ContentContext";
import "./Presentation.css";

function Presentation() {
    const { isDarkTheme } = useTheme();
    const { content } = useContent();
    const { profile, heroMetrics } = content;

    const portraitSrc = isDarkTheme
        ? profile.photoDarkURL?.trim() || fotoDark
        : profile.photoLightURL?.trim() || fotoLight;
    const resumeHref = profile.resumeURL?.trim() || Curriculo;
    const isExternalResume = Boolean(profile.resumeURL?.trim());
    const heroTags = Array.isArray(profile.heroTags) && profile.heroTags.length > 0
        ? profile.heroTags
        : ["SQL Server", "Python", "ETL", "AWS S3", "Modelagem de Dados"];

    // Garante preenchimento contínuo na barra animada mesmo com poucos itens
    const repeatCount = Math.max(4, Math.ceil(16 / heroTags.length));
    const halfMarquee = Array.from({ length: repeatCount }, () => heroTags).flat();
    const marqueeItems = [...halfMarquee, ...halfMarquee];
    const parsedSpeed = Number(profile.marqueeSpeed);
    const marqueeSpeed = Number.isFinite(parsedSpeed)
        ? Math.min(120, Math.max(10, parsedSpeed))
        : 38;

    const scrollToProjects = (event) => {
        event.preventDefault();
        const section = document.getElementById("projetos");
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="editorial-hero-wrap">
            {/* Bloco Hero Lavanda */}
            <div className="hero-band">
                {/* Aurora boreal sutil concentrada no lado da foto */}
                <div className="hero-aurora-layer" aria-hidden="true">
                    <span className="hero-aurora hero-aurora-1" />
                    <span className="hero-aurora hero-aurora-2" />
                    <span className="hero-aurora hero-aurora-3" />
                    {/* Estrelas cadentes sutis (chuva suave no lado da foto) */}
                    <span className="hero-shooting-star hero-shooting-star-1" />
                    <span className="hero-shooting-star hero-shooting-star-2" />
                    <span className="hero-shooting-star hero-shooting-star-3" />
                    <span className="hero-shooting-star hero-shooting-star-4" />
                </div>

                {/* Ondas orgânicas sutis no fundo (inspiradas no banner do LinkedIn/GitHub) */}
                <svg
                    className="hero-bg-waves"
                    viewBox="0 0 1440 620"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                >
                    <defs>
                        <linearGradient id="heroBgWaveGrad" x1="0" y1="0" x2="1440" y2="620" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="var(--brand-primary)" />
                            <stop offset="50%" stopColor="var(--brand-accent)" />
                            <stop offset="100%" stopColor="var(--band-statement)" />
                        </linearGradient>
                    </defs>
                    {/* Ondas orgânicas apenas no lado da foto (área de texto totalmente limpa) */}
                    <path
                        className="hero-bg-wave-path hero-bg-wave-2"
                        d="M930 -60 C 905 95, 1110 140, 1185 250 C 1265 368, 1055 465, 990 365 C 930 272, 1125 198, 1335 270 C 1435 305, 1485 385, 1530 445"
                        stroke="url(#heroBgWaveGrad)"
                        strokeWidth="48"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* Onda complementar no canto inferior direito */}
                    <path
                        className="hero-bg-wave-path hero-bg-wave-3"
                        d="M1140 660 C 1215 535, 1375 500, 1510 565"
                        stroke="url(#heroBgWaveGrad)"
                        strokeWidth="42"
                        strokeLinecap="round"
                    />
                </svg>

                <div className="v2-container hero-grid">
                    <div className="hero-content">
                        {profile.availability && (
                            <span className="hero-kicker">
                                <span className="hero-kicker-dot" aria-hidden="true" />
                                {profile.availability}
                            </span>
                        )}

                        <h1 className="hero-title">
                            {profile.name}
                            <span className="hero-title-italic">{profile.role}</span>
                        </h1>

                        <p className="hero-description">{profile.shortBio}</p>

                        <div className="hero-actions">
                            <a
                                href="#projetos"
                                onClick={scrollToProjects}
                                className="hero-btn hero-btn-primary"
                            >
                                Explorar Projetos
                            </a>
                            <a
                                href={resumeHref}
                                download={!isExternalResume}
                                target={isExternalResume ? "_blank" : undefined}
                                rel={isExternalResume ? "noopener noreferrer" : undefined}
                                className="hero-btn hero-btn-secondary"
                            >
                                Baixar Currículo
                            </a>
                        </div>

                        <div className="hero-socials">
                            {profile.linkedin && (
                                <a
                                    href={profile.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hero-social-pill"
                                >
                                    <svg
                                        className="hero-social-icon"
                                        viewBox="0 0 50 50"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M46.2988 0H3.69141C1.65039 0 0 1.61133 0 3.60352V46.3867C0 48.3789 1.65039 50 3.69141 50H46.2988C48.3398 50 50 48.3789 50 46.3965V3.60352C50 1.61133 48.3398 0 46.2988 0ZM14.834 42.6074H7.41211V18.7402H14.834V42.6074ZM11.123 15.4883C8.74023 15.4883 6.81641 13.5645 6.81641 11.1914C6.81641 8.81836 8.74023 6.89453 11.123 6.89453C13.4961 6.89453 15.4199 8.81836 15.4199 11.1914C15.4199 13.5547 13.4961 15.4883 11.123 15.4883ZM42.6074 42.6074H35.1953V31.0059C35.1953 28.2422 35.1465 24.6777 31.3379 24.6777C27.4805 24.6777 26.8945 27.6953 26.8945 30.8105V42.6074H19.4922V18.7402H26.6016V22.002H26.6992C27.6855 20.127 30.1074 18.1445 33.7109 18.1445C41.2207 18.1445 42.6074 23.0859 42.6074 29.5117V42.6074Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span>LinkedIn</span>
                                </a>
                            )}
                            {profile.github && (
                                <a
                                    href={profile.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hero-social-pill"
                                >
                                    <svg
                                        className="hero-social-icon"
                                        viewBox="0 0 50 50"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M25.0207 0C11.1849 0 0 11.2673 0 25.2066C0 36.349 7.16655 45.7808 17.1084 49.119C18.3514 49.3699 18.8067 48.5766 18.8067 47.9093C18.8067 47.3249 18.7658 45.3219 18.7658 43.2349C11.8056 44.7375 10.3562 40.2301 10.3562 40.2301C9.23769 37.3088 7.58037 36.5579 7.58037 36.5579C5.30231 35.0138 7.7463 35.0138 7.7463 35.0138C10.2733 35.1808 11.5992 37.6012 11.5992 37.6012C13.8358 41.4403 17.4398 40.3555 18.8897 39.6877C19.0966 38.0601 19.7599 36.9333 20.4641 36.3075C14.9128 35.7231 9.07227 33.5531 9.07227 23.8709C9.07227 21.1165 10.0658 18.8631 11.6402 17.1105C11.3918 16.4846 10.5217 13.8967 11.8891 10.4331C11.8891 10.4331 14.0017 9.76521 18.7653 13.0204C20.8047 12.4687 22.9079 12.188 25.0207 12.1856C27.1333 12.1856 29.2869 12.4781 31.2756 13.0204C36.0396 9.76521 38.1523 10.4331 38.1523 10.4331C39.5197 13.8967 38.6491 16.4846 38.4007 17.1105C40.0165 18.8631 40.9691 21.1165 40.9691 23.8709C40.9691 33.5531 35.1285 35.6811 29.5358 36.3075C30.4475 37.1003 31.2341 38.6024 31.2341 40.9814C31.2341 44.3616 31.1931 47.0745 31.1931 47.9088C31.1931 48.5766 31.649 49.3699 32.8914 49.1195C42.8333 45.7803 49.9999 36.349 49.9999 25.2066C50.0409 11.2673 38.815 0 25.0207 0Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span>GitHub</span>
                                </a>
                            )}
                            {(profile.emailLink || profile.email) && (
                                <a
                                    href={profile.emailLink || `mailto:${profile.email}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hero-social-pill"
                                >
                                    <svg
                                        className="hero-social-icon"
                                        viewBox="0 0 49 50"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M24.9996 20.4545V30.1363H38.4541C37.8633 33.2499 36.0904 35.8864 33.4313 37.6591L41.5449 43.9546C46.2722 39.5911 48.9995 33.182 48.9995 25.5684C48.9995 23.7957 48.8404 22.091 48.5449 20.4547L24.9996 20.4545Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M10.9889 29.7584L9.15902 31.1592L2.68164 36.2045C6.79527 44.3635 15.2265 50 24.9991 50C31.7489 50 37.408 47.7727 41.5444 43.9546L33.4308 37.6591C31.2035 39.1591 28.3626 40.0683 24.9991 40.0683C18.4991 40.0683 12.9766 35.6819 10.9992 29.7728L10.9889 29.7584Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M2.68162 13.7955C0.977171 17.159 0 20.9545 0 24.9999C0 29.0452 0.977171 32.8408 2.68162 36.2043C2.68162 36.2268 10.9999 29.7497 10.9999 29.7497C10.4999 28.2497 10.2044 26.6589 10.2044 24.9996C10.2044 23.3403 10.4999 21.7495 10.9999 20.2495L2.68162 13.7955Z"
                                            fill="currentColor"
                                        />
                                        <path
                                            d="M24.9996 9.95454C28.6815 9.95454 31.9542 11.2272 34.5678 13.6818L41.7268 6.52281C37.3859 2.47743 31.7497 0 24.9996 0C15.227 0 6.79527 5.61363 2.68164 13.7955L10.9997 20.25C12.9769 14.3409 18.4997 9.95454 24.9996 9.95454Z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span>E-mail</span>
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-blob-stage">
                            {/* Estrelas sutis com troca leve de tom */}
                            <svg
                                className="hero-sparkle hero-sparkle-1"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-2"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 4L18 14L28 16L18 18L16 28L14 18L4 16L14 14L16 4Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-3"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 3L18.5 13.5L29 16L18.5 18.5L16 29L13.5 18.5L3 16L13.5 13.5L16 3Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-4"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 5L17.8 14.2L27 16L17.8 17.8L16 27L14.2 17.8L5 16L14.2 14.2L16 5Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-5"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 6L17.6 14.4L26 16L17.6 17.6L16 26L14.4 17.6L6 16L14.4 14.4L16 6Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-6"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 3L18.2 13.8L29 16L18.2 18.2L16 29L13.8 18.2L3 16L13.8 13.8L16 3Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-7"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 5L17.7 14.3L27 16L17.7 17.7L16 27L14.3 17.7L5 16L14.3 14.3L16 5Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-8"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 4L18.1 13.9L28 16L18.1 18.1L16 28L13.9 18.1L4 16L13.9 13.9L16 4Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <svg
                                className="hero-sparkle hero-sparkle-9"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 6L17.5 14.5L26 16L17.5 17.5L16 26L14.5 17.5L6 16L14.5 14.5L16 6Z"
                                    fill="currentColor"
                                />
                            </svg>

                            {/* Contornos de onda quase transparentes ao redor da borda */}
                            <div className="hero-wave-ring hero-wave-ring-1" aria-hidden="true" />
                            <div className="hero-wave-ring hero-wave-ring-2" aria-hidden="true" />
                            <div className="hero-portrait-frame">
                                <img
                                    className="hero-portrait"
                                    src={portraitSrc}
                                    alt={`Foto de ${profile.name}`}
                                />
                            </div>
                            {profile.location && (
                                <div className="hero-location-sticker">
                                    <span>{profile.location}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Faixa Marquee Editorial inclinada */}
            <div className="hero-ribbon-wrap" aria-hidden="true">
                <div className="hero-ribbon">
                    <div
                        className="hero-ribbon-track"
                        style={{ animationDuration: `${marqueeSpeed}s` }}
                    >
                        {marqueeItems.map((tag, idx) => (
                            <span className="hero-ribbon-item" key={`${tag}-${idx}`}>
                                <span>{tag}</span>
                                <span className="hero-ribbon-star">✦</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Faixa de Métricas em Creme Editorial */}
            {Array.isArray(heroMetrics) && heroMetrics.length > 0 && (
                <div className="metrics-band">
                    <div className="v2-container">
                        <div className="metrics-strip" aria-label="Destaques profissionais">
                            {heroMetrics.map((metric, idx) => (
                                <div
                                    className="metric-editorial"
                                    key={`${metric.value}-${idx}`}
                                >
                                    <strong className="metric-editorial-value">
                                        {metric.value}
                                    </strong>
                                    <span className="metric-editorial-label">
                                        {metric.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Presentation;
