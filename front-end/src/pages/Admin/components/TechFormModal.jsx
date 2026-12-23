import React, { useState, useEffect } from "react";
import { TECH_CATEGORIES, TECH_LEVELS } from "../../../constants/portfolio";

const INITIAL_STATE = {
    name: "",
    icon: "",
    nivel: "Intermediário",
    category: "dados",
};

const TechFormModal = ({ isOpen, technology, isSaving = false, onClose, onSave }) => {
    const [form, setForm] = useState(INITIAL_STATE);
    const [error, setError] = useState("");
    const [iconError, setIconError] = useState(false);

    useEffect(() => {
        if (!isOpen) return;
        setError("");
        setIconError(false);

        if (technology) {
            setForm({
                name: technology.name || "",
                icon: technology.icon || "",
                nivel: technology.nivel || "Intermediário",
                category: (technology.category || "dados").toLowerCase(),
            });
        } else {
            setForm(INITIAL_STATE);
        }
    }, [isOpen, technology]);

    if (!isOpen) return null;

    const handleChange = (field) => (event) => {
        if (field === "icon") setIconError(false);
        setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (!form.name.trim()) {
            setError("Informe o nome da tecnologia.");
            return;
        }
        if (!form.icon.trim()) {
            setError("Informe a URL do ícone.");
            return;
        }

        onSave({
            name: form.name.trim().toLowerCase(),
            icon: form.icon.trim(),
            nivel: form.nivel.trim(),
            category: form.category.trim().toLowerCase(),
        });
    };

    return (
        <div
            className="admin-modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tech-modal-title"
        >
            <div className="admin-modal admin-modal-sm">
                <div className="admin-modal-header">
                    <h2 id="tech-modal-title">
                        {technology ? "Editar Tecnologia" : "Nova Tecnologia"}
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
                                <label htmlFor="tech-name">Nome *</label>
                                <input
                                    id="tech-name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange("name")}
                                    placeholder="Ex: React"
                                    required
                                />
                            </div>

                            <div className="admin-field">
                                <label htmlFor="tech-category">Categoria *</label>
                                <select
                                    id="tech-category"
                                    value={form.category}
                                    onChange={handleChange("category")}
                                >
                                    {TECH_CATEGORIES.map((cat) => (
                                        <option key={cat.key} value={cat.key}>
                                            {cat.label}
                                        </option>
                                    ))}
                                    {technology &&
                                        !TECH_CATEGORIES.some(
                                            (c) =>
                                                c.key ===
                                                (technology.category || "").toLowerCase()
                                        ) && (
                                            <option
                                                value={(technology.category || "").toLowerCase()}
                                            >
                                                {technology.category}
                                            </option>
                                        )}
                                </select>
                            </div>

                            <div className="admin-field">
                                <label htmlFor="tech-nivel">Nível *</label>
                                <select
                                    id="tech-nivel"
                                    value={form.nivel}
                                    onChange={handleChange("nivel")}
                                >
                                    {TECH_LEVELS.map((level) => (
                                        <option key={level} value={level}>
                                            {level}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="admin-field admin-field-span-2">
                                <label htmlFor="tech-icon">URL do Ícone *</label>
                                <input
                                    id="tech-icon"
                                    type="url"
                                    value={form.icon}
                                    onChange={handleChange("icon")}
                                    placeholder="https://skillicons.dev/icons?i=react"
                                    required
                                />
                                {form.icon.trim() && (
                                    <div className="admin-icon-preview">
                                        {iconError ? (
                                            <span>Prévia indisponível</span>
                                        ) : (
                                            <img
                                                src={form.icon.trim()}
                                                alt="Prévia do ícone"
                                                onError={() => setIconError(true)}
                                            />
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
                                : technology
                                ? "Salvar Alterações"
                                : "Adicionar Tecnologia"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TechFormModal;
