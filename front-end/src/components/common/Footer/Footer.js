import React from "react";
import { Link } from "react-router-dom";
import { avatarSaudacao } from "../../../assets/images.js";
import { PROFILE } from "../../../constants/portfolio.js";
import "./Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-nome">
                    <p className="footer-titulo">{PROFILE.shortName}</p>
                    <p className="footer-despedida">
                        Obrigada por visitar meu portfólio! Fico feliz em tê-lo aqui!
                    </p>
                </div>

                <div className="footer-contato">
                    <h3>Contato</h3>
                    <ul>
                        <li>
                            <a
                                href={PROFILE.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <img
                                    src="https://skillicons.dev/icons?i=linkedin"
                                    alt="LinkedIn"
                                    loading="lazy"
                                />
                            </a>
                        </li>
                        <li>
                            <a
                                href={PROFILE.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <img
                                    src="https://skillicons.dev/icons?i=github&theme=light"
                                    alt="GitHub"
                                    loading="lazy"
                                />
                            </a>
                        </li>
                        <li>
                            <a
                                href={PROFILE.emailLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Gmail"
                            >
                                <img
                                    src="https://skillicons.dev/icons?i=gmail&theme=light"
                                    alt="Gmail"
                                    loading="lazy"
                                />
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="footer-img">
                    <img src={avatarSaudacao} alt={`Avatar de ${PROFILE.name}`} />
                </div>
            </div>

            <hr className="footer-divider" />

            <div className="footer-bottom">
                <p className="footer-copy">
                    &copy; {currentYear} {PROFILE.name}. Todos os direitos reservados.
                </p>
                <Link to="/admin" className="footer-admin-link">
                    Área Admin
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
