import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useContent } from "../../context/ContentContext";
import ThemeToggleButton from "../../components/shared/ThemeToggleButton";
import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../../services/projectsService";
import {
    getTechnologies,
    createTechnology,
    updateTechnology,
    deleteTechnologyById,
} from "../../services/technologiesService";
import { updatePortfolioContent } from "../../services/contentService";
import { writeCache, CACHE_KEYS } from "../../utils/cache";
import { TECH_CATEGORIES } from "../../constants/portfolio";
import ProjectFormModal from "./components/ProjectFormModal";
import TechFormModal from "./components/TechFormModal";
import ConfirmModal from "./components/ConfirmModal";
import ContentProfileTab from "./components/ContentProfileTab";
import ContentExperienceTab from "./components/ContentExperienceTab";
import ContentEducationTab from "./components/ContentEducationTab";
import SectionHeaderEditor from "./components/SectionHeaderEditor";
import "./Admin.css";

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const { content, refreshContent, applyContentUpdate } = useContent();
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("projects");
    const [projects, setProjects] = useState([]);
    const [technologies, setTechnologies] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSavingContent, setIsSavingContent] = useState(false);
    const [loadError, setLoadError] = useState("");

    const [projectSearch, setProjectSearch] = useState("");
    const [projectCategoryFilter, setProjectCategoryFilter] = useState("all");
    const [techCategoryFilter, setTechCategoryFilter] = useState("all");
    const [projectsHeaderDraft, setProjectsHeaderDraft] = useState(
        content.sectionHeaders?.projects || {}
    );
    const [skillsHeaderDraft, setSkillsHeaderDraft] = useState(
        content.sectionHeaders?.skills || {}
    );

    useEffect(() => {
        setProjectsHeaderDraft(content.sectionHeaders?.projects || {});
        setSkillsHeaderDraft(content.sectionHeaders?.skills || {});
    }, [content.sectionHeaders]);

    const [projectModalOpen, setProjectModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [isSavingProject, setIsSavingProject] = useState(false);

    const [techModalOpen, setTechModalOpen] = useState(false);
    const [editingTech, setEditingTech] = useState(null);
    const [isSavingTech, setIsSavingTech] = useState(false);

    const [confirmState, setConfirmState] = useState({
        open: false,
        type: null,
        item: null,
        isDeleting: false,
    });

    const [toast, setToast] = useState(null);

    const showToast = useCallback((message, type = "success") => {
        setToast({ message, type });
    }, []);

    useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), 3500);
        return () => clearTimeout(timer);
    }, [toast]);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setLoadError("");
        try {
            const [projectsData, techsData] = await Promise.all([
                getProjects(),
                getTechnologies(),
                refreshContent(),
            ]);
            setProjects(projectsData);
            setTechnologies(techsData);
            writeCache(CACHE_KEYS.projects, projectsData);
            writeCache(CACHE_KEYS.technologies, techsData);
        } catch (err) {
            setLoadError(
                err.response?.data?.message ||
                    "Erro ao carregar dados da API. Verifique sua conexão e tente novamente."
            );
        } finally {
            setIsLoading(false);
        }
    }, [refreshContent]);

    useEffect(() => {
        const meta = document.querySelector('meta[name="robots"]');
        if (meta) meta.setAttribute("content", "noindex, nofollow");
        return () => {
            if (meta) meta.setAttribute("content", "index, follow");
        };
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const projectCategories = useMemo(() => {
        const unique = new Set(
            projects.map((p) => (p.category || "").toLowerCase()).filter(Boolean)
        );
        return Array.from(unique).sort();
    }, [projects]);

    const filteredProjects = useMemo(() => {
        const term = projectSearch.trim().toLowerCase();
        return projects.filter((proj) => {
            const matchesCategory =
                projectCategoryFilter === "all" ||
                (proj.category || "").toLowerCase() === projectCategoryFilter;
            const matchesSearch =
                !term ||
                proj.title?.toLowerCase().includes(term) ||
                proj.description?.toLowerCase().includes(term) ||
                proj.category?.toLowerCase().includes(term);
            return matchesCategory && matchesSearch;
        });
    }, [projects, projectSearch, projectCategoryFilter]);

    const filteredTechnologies = useMemo(() => {
        if (techCategoryFilter === "all") return technologies;
        return technologies.filter(
            (tech) => (tech.category || "").toLowerCase() === techCategoryFilter
        );
    }, [technologies, techCategoryFilter]);

    const handleLogout = () => {
        logout();
        navigate("/admin/login", { replace: true });
    };

    const handleSaveProject = async (payload) => {
        setIsSavingProject(true);
        try {
            if (editingProject) {
                await updateProject(editingProject._id, payload);
                showToast("Projeto atualizado com sucesso!");
            } else {
                await createProject(payload);
                showToast("Projeto criado com sucesso!");
            }
            setProjectModalOpen(false);
            setEditingProject(null);
            await fetchData();
        } catch (err) {
            showToast(
                err.response?.data?.message || "Erro ao salvar projeto.",
                "error"
            );
        } finally {
            setIsSavingProject(false);
        }
    };

    const handleSaveTech = async (payload) => {
        setIsSavingTech(true);
        try {
            if (editingTech) {
                await updateTechnology(editingTech._id, payload);
                showToast("Tecnologia atualizada com sucesso!");
            } else {
                await createTechnology(payload);
                showToast("Tecnologia adicionada com sucesso!");
            }
            setTechModalOpen(false);
            setEditingTech(null);
            await fetchData();
        } catch (err) {
            showToast(
                err.response?.data?.message || "Erro ao salvar tecnologia.",
                "error"
            );
        } finally {
            setIsSavingTech(false);
        }
    };

    const handleSaveContent = async (payload) => {
        setIsSavingContent(true);
        try {
            const response = await updatePortfolioContent(payload);
            if (response?.content) {
                applyContentUpdate(response.content);
            } else {
                await refreshContent();
            }
            showToast(response?.message || "Conteúdo atualizado com sucesso!");
        } catch (err) {
            showToast(
                err.response?.data?.message || "Erro ao salvar alterações do portfólio.",
                "error"
            );
        } finally {
            setIsSavingContent(false);
        }
    };

    const handleSetFeatured = async (proj) => {
        try {
            await updateProject(proj._id, { featured: true });
            showToast(`"${proj.title}" definido como projeto em destaque!`);
            await fetchData();
        } catch (err) {
            showToast(
                err.response?.data?.message || "Erro ao definir destaque.",
                "error"
            );
        }
    };

    const requestDeleteProject = (proj) => {
        setConfirmState({ open: true, type: "project", item: proj, isDeleting: false });
    };

    const requestDeleteTech = (tech) => {
        setConfirmState({ open: true, type: "tech", item: tech, isDeleting: false });
    };

    const handleConfirmDelete = async () => {
        const { type, item } = confirmState;
        if (!item) return;

        setConfirmState((prev) => ({ ...prev, isDeleting: true }));
        try {
            if (type === "project") {
                await deleteProject(item._id);
                showToast("Projeto excluído com sucesso!");
            } else {
                await deleteTechnologyById(item._id);
                showToast("Tecnologia excluída com sucesso!");
            }
            setConfirmState({ open: false, type: null, item: null, isDeleting: false });
            await fetchData();
        } catch (err) {
            showToast(
                err.response?.data?.message || "Não foi possível excluir o item.",
                "error"
            );
            setConfirmState((prev) => ({ ...prev, isDeleting: false }));
        }
    };

    return (
        <div className="admin-page">
            <header className="admin-header">
                <div className="admin-header-inner">
                    <div className="admin-brand">
                        <Link to="/" className="admin-star-brand admin-star-brand-sm">
                            <svg
                                className="admin-star-icon"
                                viewBox="0 0 32 32"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M16 2L18.8 13.2L30 16L18.8 18.8L16 30L13.2 18.8L2 16L13.2 13.2L16 2Z"
                                    fill="currentColor"
                                />
                            </svg>
                            <span>Laysa</span>
                        </Link>
                        <span className="admin-brand-divider" aria-hidden="true" />
                        <div>
                            <h1 className="admin-brand-title">Painel Admin</h1>
                            <p className="admin-brand-subtitle">
                                {user?.username || user?.email || "Administradora"}
                            </p>
                        </div>
                    </div>

                    <div className="admin-header-actions">
                        <ThemeToggleButton id="admin-darkmode-toggle" />
                        <Link to="/" className="admin-btn admin-btn-ghost">
                            Ver Portfólio
                        </Link>
                        <button
                            type="button"
                            className="admin-btn admin-btn-outline-danger"
                            onClick={handleLogout}
                        >
                            Sair
                        </button>
                    </div>
                </div>
                <div className="admin-header-accent" aria-hidden="true" />
            </header>

            <main className="admin-main">
                <section className="admin-stats" aria-label="Resumo do portfólio">
                    <div className="admin-stat-card">
                        <span className="admin-stat-label">Projetos</span>
                        <strong className="admin-stat-value">{projects.length}</strong>
                    </div>
                    <div className="admin-stat-card">
                        <span className="admin-stat-label">Experiências</span>
                        <strong className="admin-stat-value">
                            {(content.experiences || []).length}
                        </strong>
                    </div>
                    <div className="admin-stat-card">
                        <span className="admin-stat-label">Tecnologias</span>
                        <strong className="admin-stat-value">{technologies.length}</strong>
                    </div>
                </section>

                <div className="admin-tabs-bar">
                    <div className="admin-tabs admin-tabs-scroll" role="tablist">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "projects"}
                            className={`admin-tab ${activeTab === "projects" ? "active" : ""}`}
                            onClick={() => setActiveTab("projects")}
                        >
                            Projetos ({projects.length})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "technologies"}
                            className={`admin-tab ${
                                activeTab === "technologies" ? "active" : ""
                            }`}
                            onClick={() => setActiveTab("technologies")}
                        >
                            Tecnologias ({technologies.length})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "profile"}
                            className={`admin-tab ${activeTab === "profile" ? "active" : ""}`}
                            onClick={() => setActiveTab("profile")}
                        >
                            Perfil &amp; Sobre
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "experience"}
                            className={`admin-tab ${activeTab === "experience" ? "active" : ""}`}
                            onClick={() => setActiveTab("experience")}
                        >
                            Experiência
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "education"}
                            className={`admin-tab ${activeTab === "education" ? "active" : ""}`}
                            onClick={() => setActiveTab("education")}
                        >
                            Formação &amp; Mais
                        </button>
                    </div>

                    {(activeTab === "projects" || activeTab === "technologies") && (
                        <button
                            type="button"
                            className="admin-btn admin-btn-primary"
                            onClick={() => {
                                if (activeTab === "projects") {
                                    setEditingProject(null);
                                    setProjectModalOpen(true);
                                } else {
                                    setEditingTech(null);
                                    setTechModalOpen(true);
                                }
                            }}
                        >
                            {activeTab === "projects" ? "+ Novo Projeto" : "+ Nova Tecnologia"}
                        </button>
                    )}
                </div>

                {loadError && (
                    <div className="admin-alert admin-alert-error admin-alert-row" role="alert">
                        <span>{loadError}</span>
                        <button
                            type="button"
                            className="admin-btn admin-btn-ghost"
                            onClick={fetchData}
                        >
                            Tentar novamente
                        </button>
                    </div>
                )}

                {isLoading ? (
                    <div className="admin-empty-card">
                        <div className="spinner"></div>
                        <p>Carregando dados do portfólio...</p>
                    </div>
                ) : activeTab === "profile" ? (
                    <ContentProfileTab
                        content={content}
                        isSaving={isSavingContent}
                        onSave={handleSaveContent}
                    />
                ) : activeTab === "experience" ? (
                    <ContentExperienceTab
                        content={content}
                        isSaving={isSavingContent}
                        onSave={handleSaveContent}
                    />
                ) : activeTab === "education" ? (
                    <ContentEducationTab
                        content={content}
                        isSaving={isSavingContent}
                        onSave={handleSaveContent}
                    />
                ) : activeTab === "projects" ? (
                    <section aria-label="Gerenciamento de projetos" className="admin-cms-stack">
                        <SectionHeaderEditor
                            sectionTitle="Cabeçalho da seção Projetos"
                            description="Edite o rótulo (ex: Portfólio), título e subtítulo exibidos no portfólio."
                            value={projectsHeaderDraft}
                            onChange={setProjectsHeaderDraft}
                            onSaveButton={
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-primary"
                                    disabled={isSavingContent}
                                    onClick={() =>
                                        handleSaveContent({
                                            sectionHeaders: {
                                                ...(content.sectionHeaders || {}),
                                                projects: projectsHeaderDraft,
                                            },
                                        })
                                    }
                                >
                                    {isSavingContent ? "Salvando..." : "Salvar Cabeçalho"}
                                </button>
                            }
                        />

                        <div>
                        <div className="admin-filters">
                            <input
                                type="search"
                                className="admin-search-input"
                                placeholder="Buscar por título, descrição ou categoria..."
                                value={projectSearch}
                                onChange={(e) => setProjectSearch(e.target.value)}
                            />
                            <select
                                className="admin-filter-select"
                                value={projectCategoryFilter}
                                onChange={(e) => setProjectCategoryFilter(e.target.value)}
                                aria-label="Filtrar projetos por categoria"
                            >
                                <option value="all">Todas as categorias</option>
                                {projectCategories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat.toUpperCase()}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {filteredProjects.length === 0 ? (
                            <div className="admin-empty-card">
                                <p>
                                    {projects.length === 0
                                        ? "Nenhum projeto cadastrado ainda."
                                        : "Nenhum projeto corresponde aos filtros atuais."}
                                </p>
                                {projects.length === 0 && (
                                    <button
                                        type="button"
                                        className="admin-btn admin-btn-primary"
                                        onClick={() => {
                                            setEditingProject(null);
                                            setProjectModalOpen(true);
                                        }}
                                    >
                                        Criar primeiro projeto
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="admin-projects-grid">
                                {filteredProjects.map((proj) => (
                                    <article className="admin-project-card" key={proj._id}>
                                        <div className="admin-project-thumb">
                                            <img
                                                src={proj.image}
                                                alt={`Prévia de ${proj.title}`}
                                                loading="lazy"
                                            />
                                            {proj.featured && (
                                                <span className="admin-featured-badge">
                                                    ★ Destaque
                                                </span>
                                            )}
                                            <span className="admin-order-badge">
                                                #{proj.value ?? 0}
                                            </span>
                                        </div>

                                        <div className="admin-project-body">
                                            <span className="admin-category-pill">
                                                {proj.category}
                                            </span>
                                            <h2 className="admin-project-title">{proj.title}</h2>
                                            <p className="admin-project-desc">
                                                {proj.description}
                                            </p>

                                            <div className="admin-project-techs">
                                                {Array.isArray(proj.technologies) &&
                                                proj.technologies.length > 0 ? (
                                                    proj.technologies.map((tech, idx) => (
                                                        <span
                                                            key={tech._id || tech.name || idx}
                                                            className="admin-mini-badge"
                                                        >
                                                            {typeof tech === "string"
                                                                ? tech
                                                                : tech.name}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="admin-helper-text">
                                                        Sem tecnologias vinculadas
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="admin-project-footer">
                                            <div className="admin-project-links">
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
                                            <div className="admin-card-actions">
                                                {!proj.featured && (
                                                    <button
                                                        type="button"
                                                        className="admin-btn admin-btn-sm admin-btn-ghost"
                                                        onClick={() => handleSetFeatured(proj)}
                                                        title="Definir como projeto em destaque"
                                                    >
                                                        ★ Destacar
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                                    onClick={() => {
                                                        setEditingProject(proj);
                                                        setProjectModalOpen(true);
                                                    }}
                                                >
                                                    Editar
                                                </button>
                                                <button
                                                    type="button"
                                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                                    onClick={() => requestDeleteProject(proj)}
                                                >
                                                    Excluir
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                        </div>
                    </section>
                ) : (
                    <section aria-label="Gerenciamento de tecnologias" className="admin-cms-stack">
                        <SectionHeaderEditor
                            sectionTitle="Cabeçalho da seção Stack / Competências"
                            description="Edite o rótulo (ex: Competências Técnicas), título e subtítulo exibidos no portfólio."
                            value={skillsHeaderDraft}
                            onChange={setSkillsHeaderDraft}
                            onSaveButton={
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-primary"
                                    disabled={isSavingContent}
                                    onClick={() =>
                                        handleSaveContent({
                                            sectionHeaders: {
                                                ...(content.sectionHeaders || {}),
                                                skills: skillsHeaderDraft,
                                            },
                                        })
                                    }
                                >
                                    {isSavingContent ? "Salvando..." : "Salvar Cabeçalho"}
                                </button>
                            }
                        />

                        <div>
                        <div className="admin-filters">
                            <select
                                className="admin-filter-select"
                                value={techCategoryFilter}
                                onChange={(e) => setTechCategoryFilter(e.target.value)}
                                aria-label="Filtrar tecnologias por categoria"
                            >
                                <option value="all">Todas as categorias</option>
                                {TECH_CATEGORIES.map((cat) => (
                                    <option key={cat.key} value={cat.key}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {filteredTechnologies.length === 0 ? (
                            <div className="admin-empty-card">
                                <p>Nenhuma tecnologia encontrada.</p>
                            </div>
                        ) : (
                            <div className="admin-tech-grid">
                                {filteredTechnologies.map((tech) => (
                                    <article className="admin-tech-card" key={tech._id}>
                                        <div className="admin-tech-card-head">
                                            <img
                                                src={tech.icon}
                                                alt={tech.name}
                                                loading="lazy"
                                            />
                                            <div>
                                                <h3>{tech.name}</h3>
                                                <p>
                                                    {tech.category} · {tech.nivel}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="admin-card-actions">
                                            <button
                                                type="button"
                                                className="admin-btn admin-btn-sm admin-btn-ghost"
                                                onClick={() => {
                                                    setEditingTech(tech);
                                                    setTechModalOpen(true);
                                                }}
                                            >
                                                Editar
                                            </button>
                                            <button
                                                type="button"
                                                className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                                onClick={() => requestDeleteTech(tech)}
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                        </div>
                    </section>
                )}
            </main>

            <ProjectFormModal
                isOpen={projectModalOpen}
                project={editingProject}
                technologiesList={technologies}
                isSaving={isSavingProject}
                onClose={() => {
                    if (!isSavingProject) {
                        setProjectModalOpen(false);
                        setEditingProject(null);
                    }
                }}
                onSave={handleSaveProject}
            />

            <TechFormModal
                isOpen={techModalOpen}
                technology={editingTech}
                isSaving={isSavingTech}
                onClose={() => {
                    if (!isSavingTech) {
                        setTechModalOpen(false);
                        setEditingTech(null);
                    }
                }}
                onSave={handleSaveTech}
            />

            <ConfirmModal
                isOpen={confirmState.open}
                title={
                    confirmState.type === "project"
                        ? "Excluir Projeto"
                        : "Excluir Tecnologia"
                }
                message={
                    confirmState.type === "project"
                        ? `Tem certeza que deseja excluir o projeto "${confirmState.item?.title}"? Esta ação não pode ser desfeita.`
                        : `Tem certeza que deseja excluir a tecnologia "${confirmState.item?.name}"?`
                }
                isLoading={confirmState.isDeleting}
                onCancel={() =>
                    setConfirmState({
                        open: false,
                        type: null,
                        item: null,
                        isDeleting: false,
                    })
                }
                onConfirm={handleConfirmDelete}
            />

            {toast && (
                <div
                    className={`admin-toast admin-toast-${toast.type}`}
                    role="status"
                    aria-live="polite"
                >
                    {toast.message}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
