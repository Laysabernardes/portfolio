import React, { useState, useEffect } from "react";
import SectionHeaderEditor from "./SectionHeaderEditor";

const moveItem = (list, index, delta) => {
    const next = [...list];
    const target = index + delta;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
};

const EMPTY_EXPERIENCE = {
    role: "",
    company: "",
    period: "",
    mode: "",
    highlight: "",
    summary: "",
    bulletsText: "",
};

const toEditable = (exp) => ({
    ...exp,
    bulletsText: Array.isArray(exp.bullets) ? exp.bullets.join("\n") : "",
});

const ContentExperienceTab = ({ content, isSaving, onSave }) => {
    const [items, setItems] = useState([]);
    const [sectionHeader, setSectionHeader] = useState(
        content.sectionHeaders?.experience || {}
    );

    useEffect(() => {
        setItems((content.experiences || []).map(toEditable));
        setSectionHeader(content.sectionHeaders?.experience || {});
    }, [content]);

    const handleChange = (idx, field, value) => {
        setItems((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const experiences = items
            .filter((item) => item.role.trim() && item.company.trim() && item.period.trim())
            .map(({ bulletsText, ...rest }) => ({
                ...rest,
                bullets: bulletsText
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean),
            }));
        onSave({
            sectionHeaders: {
                ...(content.sectionHeaders || {}),
                experience: sectionHeader,
            },
            experiences,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="admin-cms-stack">
            <SectionHeaderEditor
                sectionTitle="Cabeçalho da seção Experiência"
                description="Edite o rótulo (ex: Trajetória), título e subtítulo exibidos acima da timeline."
                value={sectionHeader}
                onChange={setSectionHeader}
            />

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Experiências Profissionais ({items.length})</h2>
                        <p>
                            O primeiro item da lista recebe o marcador de destaque como posição
                            atual.
                        </p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-primary"
                        onClick={() => setItems((prev) => [{ ...EMPTY_EXPERIENCE }, ...prev])}
                    >
                        + Nova Experiência
                    </button>
                </div>

                {items.length === 0 ? (
                    <div className="admin-empty-card">
                        <p>Nenhuma experiência cadastrada.</p>
                    </div>
                ) : (
                    <div className="admin-repeat-list">
                        {items.map((exp, idx) => (
                            <div className="admin-repeat-block" key={idx}>
                                <div className="admin-form-grid">
                                    <div className="admin-field">
                                        <label>Cargo *</label>
                                        <input
                                            type="text"
                                            value={exp.role}
                                            onChange={(e) =>
                                                handleChange(idx, "role", e.target.value)
                                            }
                                            placeholder="Ex: Analista de Dados Jr"
                                            required
                                        />
                                    </div>
                                    <div className="admin-field">
                                        <label>Empresa / Instituição *</label>
                                        <input
                                            type="text"
                                            value={exp.company}
                                            onChange={(e) =>
                                                handleChange(idx, "company", e.target.value)
                                            }
                                            placeholder="Ex: Frenet"
                                            required
                                        />
                                    </div>
                                    <div className="admin-field">
                                        <label>Período *</label>
                                        <input
                                            type="text"
                                            value={exp.period}
                                            onChange={(e) =>
                                                handleChange(idx, "period", e.target.value)
                                            }
                                            placeholder="Ex: Out. 2026 – Atual"
                                            required
                                        />
                                    </div>
                                    <div className="admin-field">
                                        <label>Modalidade / Duração</label>
                                        <input
                                            type="text"
                                            value={exp.mode || ""}
                                            onChange={(e) =>
                                                handleChange(idx, "mode", e.target.value)
                                            }
                                            placeholder="Ex: Tempo integral · Remoto"
                                        />
                                    </div>
                                    <div className="admin-field admin-field-span-2">
                                        <label>Resumo da atuação</label>
                                        <textarea
                                            rows="2"
                                            value={exp.summary || ""}
                                            onChange={(e) =>
                                                handleChange(idx, "summary", e.target.value)
                                            }
                                        />
                                    </div>
                                    <div className="admin-field admin-field-span-2">
                                        <label>Atividades / Resultados (um por linha)</label>
                                        <textarea
                                            rows="4"
                                            value={exp.bulletsText}
                                            onChange={(e) =>
                                                handleChange(idx, "bulletsText", e.target.value)
                                            }
                                            placeholder="Ingestão e padronização de bases...&#10;Criação de stored procedures em T-SQL..."
                                        />
                                    </div>
                                    <div className="admin-field admin-field-span-2">
                                        <label>Competências em destaque</label>
                                        <input
                                            type="text"
                                            value={exp.highlight || ""}
                                            onChange={(e) =>
                                                handleChange(idx, "highlight", e.target.value)
                                            }
                                            placeholder="Ex: ETL · SQL Server · Modelagem"
                                        />
                                    </div>
                                </div>

                                <div className="admin-block-footer">
                                    <button
                                        type="button"
                                        className="admin-btn admin-btn-sm admin-btn-ghost"
                                        onClick={() => setItems((prev) => moveItem(prev, idx, -1))}
                                        disabled={idx === 0}
                                    >
                                        ↑ Subir
                                    </button>
                                    <button
                                        type="button"
                                        className="admin-btn admin-btn-sm admin-btn-ghost"
                                        onClick={() => setItems((prev) => moveItem(prev, idx, 1))}
                                        disabled={idx === items.length - 1}
                                    >
                                        ↓ Descer
                                    </button>
                                    <button
                                        type="button"
                                        className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                        onClick={() =>
                                            setItems((prev) => prev.filter((_, i) => i !== idx))
                                        }
                                    >
                                        Remover
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <div className="admin-save-bar">
                <span>Clique em salvar para atualizar a timeline do portfólio.</span>
                <button
                    type="submit"
                    className="admin-btn admin-btn-primary"
                    disabled={isSaving}
                >
                    {isSaving ? "Salvando..." : "Salvar Experiências"}
                </button>
            </div>
        </form>
    );
};

export default ContentExperienceTab;
