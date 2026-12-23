import React, { useState, useEffect, useMemo } from "react";
import { PROJECT_CATEGORIES } from "../../../constants/portfolio";

const INITIAL_STATE = {
    title: "",
    category: "data science",
    customCategory: "",
    value: 1,
    description: "",
    repositoryURL: "",
    demoURL: "",
    image: "",
    technologies: [],
    featured: false,
};

const ProjectFormModal = ({
    isOpen,
    project,
    technologiesList = [],
    isSaving = false,
    onClose,
    onSave,
}) => {
    const [form, setForm] = useState(INITIAL_STATE);
    const [techSearch, setTechSearch] = useState("");
    const [error, setError] = useState("");
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        setError("");
        setTechSearch("");
        setImageError(false);

        if (project) {
            const cat = (project.category || "").toLowerCase();
            const isKnown = PROJECT_CATEGORIES.includes(cat);
            const techIds = Array.isArray(project.technologies)
                ? project.technologies.map((t) => (typeof t === "string" ? t : t._id))
                : [];

            setForm({
                title: project.title || "",
                category: isKnown ? cat : "custom",
                customCategory: isKnown ? "" : project.category || "",
                value: project.value ?? 1,
                description: project.description || "",
                repositoryURL: project.repositoryURL || "",
                demoURL: project.demoURL || "",
                image: project.image || "",
                technologies: techIds,
                featured: Boolean(project.featured),
            });
        } else {
            setForm(INITIAL_STATE);
        }
    }, [isOpen, project]);

    const filteredTechnologies = useMemo(() => {
        const term = techSearch.trim().toLowerCase();
        if (!term) return technologiesList;
        return technologiesList.filter(
            (tech) =>
                tech.name?.toLowerCase().includes(term) ||
                tech.category?.toLowerCase().includes(term)
        );
    }, [technologiesList, techSearch]);

    if (!isOpen) return null;

    const handleChange = (field) => (event) => {
        const { value } = event.target;
        if (field === "image") setImageError(false);
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const toggleTechnology = (techId) => {
        setForm((prev) => {
            const exists = prev.technologies.includes(techId);
            return {
                ...prev,
                technologies: exists
                    ? prev.technologies.filter((id) => id !== techId)
                    : [...prev.technologies, techId],
            };
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        const finalCategory =
            form.category === "custom"
                ? form.customCategory.trim().toLowerCase()
                : form.category.trim().toLowerCase();

        if (!form.title.trim()) {
            setError("Informe o título do projeto.");
            return;
        }
        if (!finalCategory) {
            setError("Informe uma categoria válida.");
            return;
        }
        if (!form.description.trim()) {
            setError("Informe a descrição do projeto.");
            return;
        }
        if (!form.repositoryURL.trim()) {
            setError("Informe a URL do repositório.");
            return;
        }
        if (!form.image.trim()) {
            setError("Informe a URL da imagem de prévia.");
            return;
        }

        const numericValue = Number(form.value);
        if (Number.isNaN(numericValue)) {
            setError("A ordem de exibição deve ser um número válido.");
            return;
        }

        onSave({
            title: form.title.trim(),
            category: finalCategory,
            value: numericValue,
            description: form.description.trim(),
            repositoryURL: form.repositoryURL.trim(),
            demoURL: form.demoURL.trim(),
            image: form.image.trim(),
            technologies: form.technologies,
            featured: Boolean(form.featured),
        });
    };

    return (
        <div
            className="admin-modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
        >
            <div className="admin-modal">
                <div className="admin-modal-header">
                    <h2 id="project-modal-title">
                        {project ? "Editar Projeto" : "Novo Projeto"}
                    </h2>
                    <button
                        type="button"
                        className="admin-modal-close"
                        onClick={onClose}
                        aria-label="Fechar modal"
                        disabled={isSaving}
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="admin-modal-form" noValidate>
                    <div className="admin-modal-body">
                        {error && (
                            <div className="admin-alert admin-alert-error" role="alert">
                                {error}
                            </div>
                        )}

                        <div className="admin-form-grid">
                            <div className="admin-field admin-field-span-2">
                                <label htmlFor="proj-title">Título *</label>
                                <input
                                    id="proj-title"
                                    type="text"
                                    value={form.title}
                                    onChange={handleChange("title")}
                                    placeholder="Ex: Sistema de Gestão Escolar"
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label htmlFor="proj-category">Categoria *</label>
                                <select
                                    id="proj-category"
                                    value={form.category}
                                    onChange={handleChange("category")}
                                >
                                    {PROJECT_CATEGORIES.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat.toUpperCase()}
                                        </option>
                                    ))}
                                    <option value="custom">Outra categoria...</option>
                                </select>
                            </div>

                            <div className="admin-field">
                                <label htmlFor="proj-value">Ordem de exibição *</label>
                                <input
                                    id="proj-value"
                                    type="number"
                                    min="0"
                                    step="1"
                                    value={form.value}
                                    onChange={handleChange("value")}
                                    required
                                />
                            </div>

                            {form.category === "custom" && (
                                <div className="admin-field admin-field-span-2">
                                    <label htmlFor="proj-custom-cat">Nome da categoria *</label>
                                    <input
                                        id="proj-custom-cat"
                                        type="text"
                                        value={form.customCategory}
                                        onChange={handleChange("customCategory")}
                                        placeholder="Ex: automação"
                                        required
                                    />
                                </div>
                            )}

                            <div className="admin-field admin-field-span-2">
                                <label htmlFor="proj-description">Descrição *</label>
                                <textarea
                                    id="proj-description"
                                    rows="4"
                                    value={form.description}
                                    onChange={handleChange("description")}
                                    placeholder="Descreva o objetivo, os recursos principais e o impacto do projeto..."
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label htmlFor="proj-repo">URL do Repositório *</label>
                                <input
                                    id="proj-repo"
                                    type="url"
                                    value={form.repositoryURL}
                                    onChange={handleChange("repositoryURL")}
                                    placeholder="https://github.com/..."
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label htmlFor="proj-demo">URL da Demo / Site</label>
                                <input
                                    id="proj-demo"
                                    type="url"
                                    value={form.demoURL}
                                    onChange={handleChange("demoURL")}
                                    placeholder="https://..."
                                />
                            </div>

                            <div className="admin-field admin-field-span-2">
                                <label htmlFor="proj-image">URL da Imagem de Prévia *</label>
                                <input
                                    id="proj-image"
                                    type="url"
                                    value={form.image}
                                    onChange={handleChange("image")}
                                    placeholder="https://.../screenshot.png"
                                    required
                                />
                                {form.image.trim() && (
                                    <div className="admin-image-preview">
                                        {imageError ? (
                                            <span>Não foi possível carregar a prévia desta URL.</span>
                                        ) : (
                                            <img
                                                src={form.image.trim()}
                                                alt="Prévia do projeto"
                                                onError={() => setImageError(true)}
                                            />
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="admin-field admin-field-span-2">
                                <label className="admin-checkbox-card" htmlFor="proj-featured">
                                    <input
                                        id="proj-featured"
                                        type="checkbox"
                                        checked={Boolean(form.featured)}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                featured: e.target.checked,
                                            }))
                                        }
                                    />
                                    <div>
                                        <strong>★ Definir como projeto em destaque</strong>
                                        <span>
                                            Será exibido no card principal no topo da seção
                                            Projetos (substitui o destaque anterior).
                                        </span>
                                    </div>
                                </label>
                            </div>

                            <div className="admin-field admin-field-span-2">
                                <div className="admin-tech-picker-header">
                                    <label>
                                        Tecnologias vinculadas ({form.technologies.length})
                                    </label>
                                    {technologiesList.length > 6 && (
                                        <input
                                            type="search"
                                            className="admin-tech-search"
                                            value={techSearch}
                                            onChange={(e) => setTechSearch(e.target.value)}
                                            placeholder="Filtrar tecnologias..."
                                        />
                                    )}
                                </div>
                                {technologiesList.length === 0 ? (
                                    <p className="admin-helper-text">
                                        Nenhuma tecnologia cadastrada. Adicione tecnologias na aba{" "}
                                        <strong>Tecnologias</strong> para vinculá-las aos projetos.
                                    </p>
                                ) : (
                                    <div className="admin-tech-chips">
                                        {filteredTechnologies.map((tech) => {
                                            const selected = form.technologies.includes(tech._id);
                                            return (
                                                <button
                                                    type="button"
                                                    key={tech._id}
                                                    className={`admin-tech-chip ${
                                                        selected ? "selected" : ""
                                                    }`}
                                                    onClick={() => toggleTechnology(tech._id)}
                                                    aria-pressed={selected}
                                                >
                                                    {tech.icon && (
                                                        <img
                                                            src={tech.icon}
                                                            alt=""
                                                            aria-hidden="true"
                                                        />
                                                    )}
                                                    <span>{tech.name}</span>
                                                </button>
                                            );
                                        })}
                                        {filteredTechnologies.length === 0 && (
                                            <p className="admin-helper-text">
                                                Nenhuma tecnologia encontrada para "{techSearch}".
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="admin-modal-footer">
                        <button
                            type="button"
                            className="admin-btn admin-btn-ghost"
                            onClick={onClose}
                            disabled={isSaving}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="admin-btn admin-btn-primary"
                            disabled={isSaving}
                        >
                            {isSaving
                                ? "Salvando..."
                                : project
                                ? "Salvar Alterações"
                                : "Criar Projeto"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectFormModal;
