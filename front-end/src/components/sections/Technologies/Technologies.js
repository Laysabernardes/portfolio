import React, { useState, useEffect } from "react";
import { getTechnologiesByCategory } from "../../../services/technologiesService";
import { TECH_CATEGORIES } from "../../../constants/portfolio";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import "./Technologies.css";

function Technologies() {
    const [tecnologias, setTecnologias] = useState([]);
    const [categoria, setCategoria] = useState("");
    const [containerColor, setContainerColor] = useState("var(--container-icon)");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!categoria) return undefined;

        let isMounted = true;
        const fetchTechnologies = async () => {
            setIsLoading(true);
            setError("");
            try {
                const data = await getTechnologiesByCategory(categoria);
                if (isMounted) {
                    setTecnologias(data);
                }
            } catch {
                if (isMounted) {
                    setTecnologias([]);
                    setError("Não foi possível carregar as tecnologias agora.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchTechnologies();
        return () => {
            isMounted = false;
        };
    }, [categoria]);

    const handleCategoriaClick = (novaCategoria, colorVar) => {
        setCategoria(novaCategoria);
        setContainerColor(`var(${colorVar})`);
    };

    const handleResetClick = () => {
        setCategoria("");
        setTecnologias([]);
        setError("");
        setContainerColor("var(--container-icon)");
    };

    return (
        <AnimatedSection>
            <div className="container-tech">
                <div className="browser-bar-tech" aria-hidden="true">
                    <div className="circle-tech"></div>
                    <div className="circle-tech"></div>
                    <div className="circle-tech"></div>
                </div>
                <div className="separator-line-tech"></div>

                <h1 className="titulo-section-tech">Hard Skills</h1>

                <div className="group-button" role="tablist" aria-label="Categorias de tecnologias">
                    {categoria && (
                        <button
                            type="button"
                            className="btn-reset"
                            onClick={handleResetClick}
                        >
                            Voltar
                        </button>
                    )}
                    {TECH_CATEGORIES.map((cat) => (
                        <button
                            type="button"
                            key={cat.key}
                            role="tab"
                            aria-selected={categoria === cat.key}
                            className={`button-tech ${cat.className} ${
                                categoria === cat.key ? "is-active" : ""
                            }`}
                            onClick={() => handleCategoriaClick(cat.key, cat.colorVar)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="container-icon" style={{ background: containerColor }}>
                    {!categoria && (
                        <div className="tech-intro">
                            <p className="texto-tech">
                                Essas são as linguagens, bibliotecas, frameworks e ferramentas com as quais tenho experiência, juntamente com meu nível de proficiência em cada uma delas. Clique em uma categoria para ver mais detalhes.
                            </p>
                            <h2 aria-hidden="true">Tech.</h2>
                        </div>
                    )}

                    {categoria && isLoading && (
                        <div className="container-carregando">
                            <p className="texto-tech-status">Carregando tecnologias...</p>
                            <div className="centralizar-spinner">
                                <div className="spinner"></div>
                            </div>
                        </div>
                    )}

                    {categoria && !isLoading && error && (
                        <div className="container-carregando">
                            <p className="texto-tech-status">{error}</p>
                        </div>
                    )}

                    {categoria && !isLoading && !error && tecnologias.length === 0 && (
                        <div className="container-carregando">
                            <p className="texto-tech-status">
                                Nenhuma tecnologia cadastrada nesta categoria ainda.
                            </p>
                        </div>
                    )}

                    {categoria && !isLoading && !error && tecnologias.length > 0 && (
                        <div className="tech-grid">
                            {tecnologias.map((tech) => (
                                <div className="tech-item" key={tech._id || tech.name}>
                                    <p className="tech-name">{tech.name}</p>
                                    <img
                                        className="tech-img"
                                        src={tech.icon}
                                        alt={tech.name}
                                        loading="lazy"
                                    />
                                    <span className="tech-nivel">{tech.nivel}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AnimatedSection>
    );
}

export default Technologies;
