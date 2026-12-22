import React, { useEffect, useState } from "react";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import "./Presentation.css";
import {
    fotoLight,
    fotoDark,
    linkedln,
    gmail,
    github,
    Curriculo,
} from "../../../assets/images.js";
import { PROFILE } from "../../../constants/portfolio.js";
import { useTheme } from "../../../context/ThemeContext";

const HIGHLIGHTS = ["Criativa", "organizada", "mente analítica"];

function Presentation() {
    const { isDarkTheme } = useTheme();
    const [activeHighlights, setActiveHighlights] = useState([]);

    useEffect(() => {
        const timers = HIGHLIGHTS.map((_, index) =>
            setTimeout(() => {
                setActiveHighlights((prev) =>
                    prev.includes(index) ? prev : [...prev, index]
                );
            }, index * 1200 + 300)
        );
        return () => timers.forEach(clearTimeout);
    }, []);

    return (
        <div className="container">
            <div className="browser-bar" aria-hidden="true">
                <div className="circle"></div>
                <div className="circle"></div>
                <div className="circle"></div>
            </div>
            <div className="separator-line"></div>
            <div className="info-profile-container">
                <div className="info">
                    <AnimatedSection>
                        <div className="titulo-presentation">
                            <h1>Olá, sou uma</h1>
                            <h1 className="destaque-titulo">Desenvolvedora</h1>
                            <h1>Full-stack.</h1>
                        </div>
                        <p className="text-presentation">
                            Estudante de Análise e Desenvolvimento de Sistemas no Instituto Federal de São Paulo.{" "}
                            <span
                                className={`highlight ${
                                    activeHighlights.includes(0) ? "highlighted" : ""
                                }`}
                            >
                                Criativa
                            </span>
                            ,{" "}
                            <span
                                className={`highlight ${
                                    activeHighlights.includes(1) ? "highlighted" : ""
                                }`}
                            >
                                organizada
                            </span>{" "}
                            e com uma{" "}
                            <span
                                className={`highlight ${
                                    activeHighlights.includes(2) ? "highlighted" : ""
                                }`}
                            >
                                mente analítica
                            </span>
                            , adoro transformar ideias em realidade. Estou pronta para mergulhar em novos desafios e contribuir em projetos que façam a diferença.
                        </p>
                        <div className="links">
                            <ul className="social-list">
                                <li className="rede-social">
                                    <a
                                        href={PROFILE.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn de Laysa"
                                    >
                                        <img src={linkedln} alt="LinkedIn" />
                                    </a>
                                </li>
                                <li className="rede-social">
                                    <a
                                        href={PROFILE.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="GitHub de Laysa"
                                    >
                                        <img src={github} alt="GitHub" />
                                    </a>
                                </li>
                                <li className="rede-social">
                                    <a
                                        href={PROFILE.emailLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Enviar e-mail para Laysa"
                                    >
                                        <img src={gmail} alt="Gmail" />
                                    </a>
                                </li>
                            </ul>
                            <a href={Curriculo} download className="botao">
                                Baixar CV
                            </a>
                        </div>
                    </AnimatedSection>
                </div>
                <div className="profile">
                    <figure className="profile-figure">
                        <img
                            className="profile-image"
                            src={isDarkTheme ? fotoDark : fotoLight}
                            alt={`Foto de ${PROFILE.name}`}
                        />
                        <figcaption className="profile-name">{PROFILE.shortName}</figcaption>
                    </figure>
                </div>
            </div>
        </div>
    );
}

export default Presentation;
