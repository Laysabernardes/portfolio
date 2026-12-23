import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { getProjects } from "../../../services/projectsService";
import { readCache, writeCache, CACHE_KEYS } from "../../../utils/cache";
import { useContent } from "../../../context/ContentContext";
import { renderEditorialTitle } from "../../../utils/formatTitle";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import "./Projects.css";

const DATA_KEYWORDS = ["data", "analytics", "bi", "ml", "engenharia"];
const DESKTOP_PROJECTS_PER_PAGE = 3;
const MOBILE_PROJECTS_PER_PAGE = 1;
const MOBILE_BREAKPOINT = "(max-width: 640px)";

const getInitialIsMobile = () => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia(MOBILE_BREAKPOINT).matches;
};

const isDataProject = (project) => {
    const cat = (project?.category || "").toLowerCase();
    return DATA_KEYWORDS.some((kw) => cat.includes(kw));
};

function Projects() {
    const { content } = useContent();
    const header = content.sectionHeaders?.projects || {};
    const [projects, setProjects] = useState(
        () => readCache(CACHE_KEYS.projects) || []
    );
    const [activeFilter, setActiveFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [isMobile, setIsMobile] = useState(getInitialIsMobile);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return undefined;
        const mq = window.matchMedia(MOBILE_BREAKPOINT);
        const handleChange = (event) => setIsMobile(event.matches);
        setIsMobile(mq.matches);
        if (mq.addEventListener) {
            mq.addEventListener("change", handleChange);
            return () => mq.removeEventListener("change", handleChange);
        }
        mq.addListener(handleChange);
        return () => mq.removeListener(handleChange);
    }, []);

    const projectsPerPage = isMobile
        ? MOBILE_PROJECTS_PER_PAGE
        : DESKTOP_PROJECTS_PER_PAGE;
    const [isLoading, setIsLoading] = useState(
        () => (readCache(CACHE_KEYS.projects) || []).length === 0
    );
    const [isSlow, setIsSlow] = useState(false);
    const [error, setError] = useState("");
    const sectionRef = useRef(null);

    const loadProjects = useCallback(async () => {
        const hasCached = (readCache(CACHE_KEYS.projects) || []).length > 0;
        if (!hasCached) setIsLoading(true);
        setError("");
        const slowTimer = setTimeout(() => setIsSlow(true), 4000);
        try {
            const data = await getProjects();
            if (Array.isArray(data)) {
                setProjects(data);
                writeCache(CACHE_KEYS.projects, data);
            }
        } catch {
            if (!hasCached) {
                setError("Não foi possível carregar os projetos no momento.");
            }
        } finally {
            clearTimeout(slowTimer);
            setIsLoading(false);
            setIsSlow(false);
        }
    }, []);

    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    useEffect(() => {
        if (!selectedProject) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") setSelectedProject(null);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [selectedProject]);

    const categories = useMemo(() => {
        const set = new Set(
            projects.map((p) => (p.category || "").toLowerCase()).filter(Boolean)
        );
        return Array.from(set);
    }, [projects]);

    const filteredProjects = useMemo(() => {
        if (activeFilter === "all") return projects;
        return projects.filter(
            (proj) => (proj.category || "").toLowerCase() === activeFilter
        );
    }, [projects, activeFilter]);

    const featuredProject = useMemo(() => {
        if (activeFilter !== "all") return null;
        return (
            filteredProjects.find((proj) => proj.featured === true) ||
            filteredProjects.find(isDataProject) ||
            filteredProjects[0] ||
            null
        );
    }, [filteredProjects, activeFilter]);

    const listWithoutFeatured = useMemo(() => {
        if (!featuredProject) return filteredProjects;
        return filteredProjects.filter((p) => p._id !== featuredProject._id);
    }, [filteredProjects, featuredProject]);

    const totalPages = Math.max(1, Math.ceil(listWithoutFeatured.length / projectsPerPage));

    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const paginatedProjects = useMemo(() => {
        const start = (currentPage - 1) * projectsPerPage;
        return listWithoutFeatured.slice(start, start + projectsPerPage);
    }, [listWithoutFeatured, currentPage, projectsPerPage]);

    const rangeStart =
        listWithoutFeatured.length === 0 ? 0 : (currentPage - 1) * projectsPerPage + 1;
    const rangeEnd = Math.min(currentPage * projectsPerPage, listWithoutFeatured.length);

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages || page === currentPage) return;
        setCurrentPage(page);
        if (sectionRef.current) {
            const top =
                sectionRef.current.getBoundingClientRect().top + window.scrollY - 90;
            window.scrollTo({ top, behavior: "smooth" });
        }
    };

    const renderTechBadges = (techs = [], limit = 4) => {
        if (!Array.isArray(techs) || techs.length === 0) return null;
        return (
            <div className="proj-tech-list">
                {techs.slice(0, limit).map((tech, idx) => (
                    <span className="proj-tech-tag" key={tech._id || tech.name || idx}>
                        {typeof tech === "string" ? tech : tech.name}
                    </span>
                ))}
                {techs.length > limit && (
                    <span className="proj-tech-tag proj-tech-more">
                        +{techs.length - limit}
                    </span>
                )}
            </div>
        );
    };

    return (
        <div className="projects-band" ref={sectionRef}>
            <div className="v2-container">
                <AnimatedSection>
                    <div className="v2-section-header v2-section-header-center">
                        <span className="v2-eyebrow">{header.eyebrow || "Portfólio"}</span>
                        <h2 className="v2-section-title">
                            {renderEditorialTitle(header.title || "Projetos em Destaque")}
                        </h2>
                        {header.subtitle && (
                            <p className="v2-section-subtitle">{header.subtitle}</p>
                        )}
                    </div>

                    {!isLoading && !error && categories.length > 1 && (
                        <div
                            className="proj-filters"
                            role="tablist"
                            aria-label="Filtrar projetos por categoria"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeFilter === "all"}
                                className={`proj-filter-btn ${
                                    activeFilter === "all" ? "active" : ""
                                }`}
                                onClick={() => setActiveFilter("all")}
                            >
                                Todos ({projects.length})
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeFilter === cat}
                                    className={`proj-filter-btn ${
                                        activeFilter === cat ? "active" : ""
                                    }`}
                                    onClick={() => setActiveFilter(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {isLoading && (
                        <>
                            {isSlow && (
                                <p className="v2-coldstart-note">
                                    Acordando o servidor de projetos, só um instante...
                                </p>
                            )}
                            <div className="proj-grid" aria-label="Carregando projetos">
                                {Array.from({ length: 3 }).map((_, idx) => (
                                    <div className="proj-card" key={idx} aria-hidden="true">
                                        <div
                                            className="v2-skeleton"
                                            style={{
                                                width: "100%",
                                                aspectRatio: "16 / 10",
                                                borderRadius: 0,
                                            }}
                                        />
                                        <div className="proj-card-body">
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "36%", height: 12 }}
                                            />
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "80%", height: 22 }}
                                            />
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "100%", height: 14 }}
                                            />
                                            <div
                                                className="v2-skeleton"
                                                style={{ width: "68%", height: 14 }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {!isLoading && error && (
                        <div className="proj-state-card">
                            <p>{error}</p>
                            <button
                                type="button"
                                className="proj-btn proj-btn-primary"
                                onClick={loadProjects}
                            >
                                Tentar novamente
                            </button>
                        </div>
                    )}

                    {!isLoading && !error && projects.length === 0 && (
                        <div className="proj-state-card">
                            <p>Nenhum projeto publicado ainda.</p>
                        </div>
                    )}

                    {!isLoading && !error && featuredProject && currentPage === 1 && (
                        <article className="proj-featured-card">
                            <div className="proj-featured-media">
                                <img
                                    src={featuredProject.image}
                                    alt={`Prévia de ${featuredProject.title}`}
                                    loading="lazy"
                                />
                                <span className="proj-featured-badge">★ Projeto em Destaque</span>
                            </div>

                            <div className="proj-featured-body">
                                <span className="proj-category">{featuredProject.category}</span>
                                <h3 className="proj-featured-title">{featuredProject.title}</h3>
                                <p className="proj-featured-desc">{featuredProject.description}</p>
                                {renderTechBadges(featuredProject.technologies, 6)}

                                <div className="proj-actions">
                                    {featuredProject.demoURL && (
                                        <a
                                            href={featuredProject.demoURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="proj-btn proj-btn-primary"
                                        >
                                            Ver Dashboard ↗
                                        </a>
                                    )}
                                    {featuredProject.repositoryURL && (
                                        <a
                                            href={featuredProject.repositoryURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="proj-btn proj-btn-secondary"
                                        >
                                            GitHub
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        className="proj-btn proj-btn-ghost"
                                        onClick={() => setSelectedProject(featuredProject)}
                                    >
                                        Detalhes
                                    </button>
                                </div>
                            </div>
                        </article>
                    )}

                    {!isLoading && !error && paginatedProjects.length > 0 && (
                        <>
                            <div className="proj-grid">
                                {paginatedProjects.map((proj) => (
                                    <article
                                        className="proj-card"
                                        key={proj._id || proj.title}
                                    >
                                        <div
                                            className="proj-card-media"
                                            onClick={() => setSelectedProject(proj)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    setSelectedProject(proj);
                                                }
                                            }}
                                            aria-label={`Abrir detalhes de ${proj.title}`}
                                        >
                                            <img
                                                src={proj.image}
                                                alt={`Prévia de ${proj.title}`}
                                                loading="lazy"
                                            />
                                        </div>

                                        <div className="proj-card-body">
                                            <span className="proj-category">{proj.category}</span>
                                            <h3 className="proj-card-title">{proj.title}</h3>
                                            <p className="proj-card-desc">{proj.description}</p>
                                            {renderTechBadges(proj.technologies, 3)}

                                            <div className="proj-card-footer">
                                                <div className="proj-card-links">
                                                    {proj.demoURL && (
                                                        <a
                                                            href={proj.demoURL}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Demo ↗
                                                        </a>
                                                    )}
                                                    {proj.repositoryURL && (
                                                        <a
                                                            href={proj.repositoryURL}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Código ↗
                                                        </a>
                                                    )}
                                                </div>
                                                <button
                                                    type="button"
                                                    className="proj-detail-link"
                                                    onClick={() => setSelectedProject(proj)}
                                                >
                                                    Ver mais →
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <nav
                                    className="proj-pagination"
                                    aria-label="Paginação de projetos"
                                >
                                    <span className="proj-pagination-info">
                                        Mostrando {rangeStart}–{rangeEnd} de{" "}
                                        {listWithoutFeatured.length} projetos
                                    </span>

                                    <div className="proj-pagination-controls">
                                        <button
                                            type="button"
                                            className="proj-page-btn"
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                        >
                                            ← Anterior
                                        </button>

                                        <div className="proj-page-numbers">
                                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                                (page) => (
                                                    <button
                                                        key={page}
                                                        type="button"
                                                        className={`proj-page-num ${
                                                            currentPage === page ? "active" : ""
                                                        }`}
                                                        onClick={() => handlePageChange(page)}
                                                        aria-current={
                                                            currentPage === page
                                                                ? "page"
                                                                : undefined
                                                        }
                                                    >
                                                        {page}
                                                    </button>
                                                )
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            className="proj-page-btn"
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                        >
                                            Próxima →
                                        </button>
                                    </div>
                                </nav>
                            )}
                        </>
                    )}
                </AnimatedSection>
            </div>

            {selectedProject && (
                <div
                    className="proj-modal-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="proj-modal-heading"
                    onClick={() => setSelectedProject(null)}
                >
                    <div className="proj-modal" onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className="proj-modal-close"
                            onClick={() => setSelectedProject(null)}
                            aria-label="Fechar detalhes do projeto"
                        >
                            ×
                        </button>
                        <div className="proj-modal-image">
                            <img src={selectedProject.image} alt={selectedProject.title} />
                        </div>
                        <div className="proj-modal-content">
                            <span className="proj-category">{selectedProject.category}</span>
                            <h3 id="proj-modal-heading" className="proj-modal-title">
                                {selectedProject.title}
                            </h3>
                            <p className="proj-modal-desc">{selectedProject.description}</p>
                            {renderTechBadges(selectedProject.technologies, 20)}
                            <div className="proj-actions">
                                {selectedProject.demoURL && (
                                    <a
                                        href={selectedProject.demoURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="proj-btn proj-btn-primary"
                                    >
                                        Abrir Projeto ↗
                                    </a>
                                )}
                                {selectedProject.repositoryURL && (
                                    <a
                                        href={selectedProject.repositoryURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="proj-btn proj-btn-secondary"
                                    >
                                        Ver Repositório
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Projects;
