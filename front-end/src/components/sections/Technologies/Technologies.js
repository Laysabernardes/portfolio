import React, { useState, useEffect, useMemo } from "react";
import { getTechnologies } from "../../../services/technologiesService";
import { TECH_CATEGORIES, mapTechCategoryToV2 } from "../../../constants/portfolio";
import { readCache, writeCache, CACHE_KEYS } from "../../../utils/cache";
import { useContent } from "../../../context/ContentContext";
import { renderEditorialTitle } from "../../../utils/formatTitle";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import "./Technologies.css";

function Technologies() {
    const { content } = useContent();
    const header = content.sectionHeaders?.skills || {};
    const [technologies, setTechnologies] = useState(
        () => readCache(CACHE_KEYS.technologies) || []
    );
    const [activeCategory, setActiveCategory] = useState("dados");
    const [isLoading, setIsLoading] = useState(
        () => (readCache(CACHE_KEYS.technologies) || []).length === 0
    );
    const [isSlow, setIsSlow] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;
        const slowTimer = setTimeout(() => {
            if (mounted) setIsSlow(true);
        }, 4000);

        const loadTechs = async () => {
            try {
                const data = await getTechnologies();
                if (mounted && Array.isArray(data)) {
                    setTechnologies(data);
                    writeCache(CACHE_KEYS.technologies, data);
                    setError("");
                }
            } catch {
                if (mounted && technologies.length === 0) {
                    setError("Não foi possível carregar as competências no momento.");
                }
            } finally {
                clearTimeout(slowTimer);
                if (mounted) {
                    setIsLoading(false);
                    setIsSlow(false);
                }
            }
        };
        loadTechs();
        return () => {
            mounted = false;
            clearTimeout(slowTimer);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const filteredTechs = useMemo(() => {
        if (activeCategory === "all") return technologies;
        return technologies.filter(
            (tech) => mapTechCategoryToV2(tech.category) === activeCategory
        );
    }, [technologies, activeCategory]);

    const getCategoryCount = (key) => {
        if (key === "all") return technologies.length;
        return technologies.filter((tech) => mapTechCategoryToV2(tech.category) === key)
            .length;
    };

    return (
        <div className="v2-section skills-band">
            <div className="v2-container">
                <AnimatedSection>
                    <div className="v2-section-header v2-section-header-center">
                        <span className="v2-eyebrow">
                            {header.eyebrow || "Competências Técnicas"}
                        </span>
                        <h2 className="v2-section-title">
                            {renderEditorialTitle(header.title || "Stack de Dados & Engenharia")}
                        </h2>
                        {header.subtitle && (
                            <p className="v2-section-subtitle">{header.subtitle}</p>
                        )}
                    </div>

                    <div
                        className="skills-tabs"
                        role="tablist"
                        aria-label="Categorias de tecnologias"
                    >
                        {TECH_CATEGORIES.map((cat) => (
                            <button
                                key={cat.key}
                                type="button"
                                role="tab"
                                aria-selected={activeCategory === cat.key}
                                className={`skills-tab ${
                                    activeCategory === cat.key ? "active" : ""
                                }`}
                                onClick={() => setActiveCategory(cat.key)}
                            >
                                <span>{cat.label}</span>
                                <span className="skills-tab-count">
                                    {getCategoryCount(cat.key)}
                                </span>
                            </button>
                        ))}
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeCategory === "all"}
                            className={`skills-tab ${activeCategory === "all" ? "active" : ""}`}
                            onClick={() => setActiveCategory("all")}
                        >
                            <span>Todas</span>
                            <span className="skills-tab-count">{getCategoryCount("all")}</span>
                        </button>
                    </div>

                    {isLoading && (
                        <>
                            {isSlow && (
                                <p className="v2-coldstart-note">
                                    Acordando o servidor de dados, só um instante...
                                </p>
                            )}
                            <div className="skills-grid" aria-label="Carregando tecnologias">
                                {Array.from({ length: 8 }).map((_, idx) => (
                                    <div className="skill-card" key={idx} aria-hidden="true">
                                        <div
                                            className="v2-skeleton"
                                            style={{ width: 44, height: 44, flexShrink: 0 }}
                                        />
                                        <div className="skill-meta" style={{ flex: 1 }}>
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "70%", height: 14 }}
                                            />
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "45%", height: 10 }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {!isLoading && error && (
                        <div className="skills-state">
                            <p>{error}</p>
                        </div>
                    )}

                    {!isLoading && !error && filteredTechs.length === 0 && (
                        <div className="skills-state">
                            <p>Nenhuma tecnologia cadastrada nesta categoria.</p>
                        </div>
                    )}

                    {!isLoading && !error && filteredTechs.length > 0 && (
                        <div className="skills-grid">
                            {filteredTechs.map((tech) => (
                                <article className="skill-card" key={tech._id || tech.name}>
                                    <div className="skill-icon-box">
                                        <img
                                            src={tech.icon}
                                            alt={tech.name}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="skill-meta">
                                        <h3 className="skill-name">{tech.name}</h3>
                                        <span className="skill-level">{tech.nivel}</span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </AnimatedSection>
            </div>
        </div>
    );
}

export default Technologies;
