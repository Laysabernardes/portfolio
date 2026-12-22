import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getProjects } from "../../../services/projectsService";
import AnimatedSection from "../../shared/AnimatedSection.jsx";
import "./Projects.css";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [direction, setDirection] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const loadProjects = useCallback(async () => {
        setIsLoading(true);
        setError("");
        try {
            const data = await getProjects();
            setProjects(data);
            setCurrentPage(1);
        } catch {
            setError("Não foi possível carregar os projetos no momento.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadProjects();
    }, [loadProjects]);

    const nextPage = () => {
        if (currentPage < projects.length) {
            setDirection(1);
            setCurrentPage((prev) => prev + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setDirection(-1);
            setCurrentPage((prev) => prev - 1);
        }
    };

    const goToPage = (page) => {
        if (page === currentPage) return;
        setDirection(page > currentPage ? 1 : -1);
        setCurrentPage(page);
    };

    const handleKeyDown = (event) => {
        if (event.key === "ArrowRight") nextPage();
        if (event.key === "ArrowLeft") prevPage();
    };

    const variants = {
        enter: (dir) => ({
            x: dir >= 0 ? 120 : -120,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (dir) => ({
            x: dir >= 0 ? -120 : 120,
            opacity: 0,
        }),
    };

    const activeProject = projects[currentPage - 1];

    return (
        <div
            className="projects-wrapper"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label="Seção de projetos"
        >
            <AnimatedSection>
                <div className="projects-inner">
                    <h1 className="title-section-project">Projetos.</h1>

                    {isLoading && (
                        <div className="project-card">
                            <div className="container-carregando-project">
                                <p className="texto-tech-status">Carregando projetos...</p>
                                <div className="centralizar-spinner">
                                    <div className="spinner"></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!isLoading && error && (
                        <div className="project-card">
                            <div className="container-carregando-project">
                                <p className="project-empty-text">{error}</p>
                                <button
                                    type="button"
                                    className="project-retry-btn"
                                    onClick={loadProjects}
                                >
                                    Tentar novamente
                                </button>
                            </div>
                        </div>
                    )}

                    {!isLoading && !error && projects.length === 0 && (
                        <div className="project-card">
                            <div className="container-carregando-project">
                                <p className="project-empty-text">
                                    Nenhum projeto publicado ainda.
                                </p>
                            </div>
                        </div>
                    )}

                    {!isLoading && !error && activeProject && (
                        <>
                            <div className="project-card">
                                <AnimatePresence custom={direction} mode="wait">
                                    <motion.div
                                        key={activeProject._id || currentPage}
                                        custom={direction}
                                        variants={variants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                    >
                                        <div className="project-container">
                                            <div className="info-projects">
                                                <p className="categoria-project">
                                                    {activeProject.category}
                                                </p>
                                                <h2 className="title-project">
                                                    {activeProject.title}
                                                </h2>

                                                <div className="tech-project">
                                                    {Array.isArray(activeProject.technologies) &&
                                                    activeProject.technologies.length > 0 ? (
                                                        activeProject.technologies.map((tech, idx) => (
                                                            <span
                                                                className="tech-item-project"
                                                                key={tech._id || tech.name || idx}
                                                            >
                                                                {typeof tech === "string"
                                                                    ? tech
                                                                    : tech.name}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="tech-item-project">
                                                            Tecnologia não informada
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="descricao-projects">
                                                    {activeProject.description}
                                                </p>

                                                <div className="links-project">
                                                    {activeProject.demoURL && (
                                                        <a
                                                            className="project-link-btn primary"
                                                            href={activeProject.demoURL}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Ver Projeto
                                                        </a>
                                                    )}
                                                    {activeProject.repositoryURL && (
                                                        <a
                                                            className="project-link-btn"
                                                            href={activeProject.repositoryURL}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Ver Código
                                                        </a>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="image-container-project">
                                                <img
                                                    src={activeProject.image}
                                                    alt={`Prévia do projeto ${activeProject.title}`}
                                                    loading="lazy"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            <div className="pagination-controls">
                                <button
                                    type="button"
                                    onClick={prevPage}
                                    disabled={currentPage === 1}
                                >
                                    Anterior
                                </button>
                                <span className="pagination-indicator">
                                    {currentPage} de {projects.length}
                                </span>
                                <button
                                    type="button"
                                    onClick={nextPage}
                                    disabled={currentPage === projects.length}
                                >
                                    Próxima
                                </button>
                            </div>

                            {projects.length > 1 && projects.length <= 12 && (
                                <div className="pagination-dots" aria-label="Selecionar projeto">
                                    {projects.map((proj, idx) => (
                                        <button
                                            key={proj._id || idx}
                                            type="button"
                                            className={`pagination-dot ${
                                                currentPage === idx + 1 ? "active" : ""
                                            }`}
                                            onClick={() => goToPage(idx + 1)}
                                            aria-label={`Ir para projeto ${idx + 1}: ${proj.title}`}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </AnimatedSection>
        </div>
    );
}

export default Projects;
