import React, { useState, useEffect } from "react";
import SectionHeaderEditor from "./SectionHeaderEditor";

const moveItem = (list, index, delta) => {
    const next = [...list];
    const target = index + delta;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
};

const ContentEducationTab = ({ content, isSaving, onSave }) => {
    const [education, setEducation] = useState([]);
    const [certifications, setCertifications] = useState([]);
    const [community, setCommunity] = useState([]);
    const [sectionHeader, setSectionHeader] = useState(
        content.sectionHeaders?.education || {}
    );

    useEffect(() => {
        setEducation(
            (content.education || []).map((item) => ({
                ...item,
                tagsText: Array.isArray(item.tags) ? item.tags.join(", ") : "",
            }))
        );
        setCertifications(content.certifications || []);
        setCommunity(content.community || []);
        setSectionHeader(content.sectionHeaders?.education || {});
    }, [content]);

    const updateList = (setter) => (idx, field, value) => {
        setter((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const cleanEducation = education
            .filter((e) => e.degree.trim() && e.institution.trim() && e.period.trim())
            .map(({ tagsText, ...rest }) => ({
                ...rest,
                tags: (tagsText || "")
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
            }));

        const cleanCertifications = certifications.filter(
            (c) => c.title.trim() && c.issuer.trim()
        );
        const cleanCommunity = community.filter((c) => c.event.trim() && c.role.trim());

        onSave({
            sectionHeaders: {
                ...(content.sectionHeaders || {}),
                education: sectionHeader,
            },
            education: cleanEducation,
            certifications: cleanCertifications,
            community: cleanCommunity,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="admin-cms-stack">
            <SectionHeaderEditor
                sectionTitle="Cabeçalho da seção Formação & Mais"
                description="Edite o rótulo (ex: Credenciais), título e subtítulo exibidos no topo desta seção."
                value={sectionHeader}
                onChange={setSectionHeader}
            />

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Formação Acadêmica ({education.length})</h2>
                        <p>Graduação, pós-graduação, cursos técnicos ou especializações.</p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-ghost"
                        onClick={() =>
                            setEducation((prev) => [
                                ...prev,
                                {
                                    degree: "",
                                    institution: "",
                                    period: "",
                                    status: "Em andamento",
                                    details: "",
                                    tagsText: "",
                                },
                            ])
                        }
                    >
                        + Formação
                    </button>
                </div>

                <div className="admin-repeat-list">
                    {education.map((edu, idx) => (
                        <div className="admin-repeat-block" key={idx}>
                            <div className="admin-form-grid">
                                <div className="admin-field admin-field-span-2">
                                    <label>Curso / Grau *</label>
                                    <input
                                        type="text"
                                        value={edu.degree}
                                        onChange={(e) =>
                                            updateList(setEducation)(idx, "degree", e.target.value)
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Instituição *</label>
                                    <input
                                        type="text"
                                        value={edu.institution}
                                        onChange={(e) =>
                                            updateList(setEducation)(
                                                idx,
                                                "institution",
                                                e.target.value
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Período *</label>
                                    <input
                                        type="text"
                                        value={edu.period}
                                        onChange={(e) =>
                                            updateList(setEducation)(idx, "period", e.target.value)
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Status</label>
                                    <select
                                        value={edu.status || "Concluído"}
                                        onChange={(e) =>
                                            updateList(setEducation)(idx, "status", e.target.value)
                                        }
                                    >
                                        <option value="Em andamento">Em andamento</option>
                                        <option value="Concluído">Concluído</option>
                                    </select>
                                </div>
                                <div className="admin-field">
                                    <label>Tags (separadas por vírgula)</label>
                                    <input
                                        type="text"
                                        value={edu.tagsText}
                                        onChange={(e) =>
                                            updateList(setEducation)(
                                                idx,
                                                "tagsText",
                                                e.target.value
                                            )
                                        }
                                        placeholder="ETL, SQL, Cloud"
                                    />
                                </div>
                                <div className="admin-field admin-field-span-2">
                                    <label>Detalhes</label>
                                    <textarea
                                        rows="2"
                                        value={edu.details || ""}
                                        onChange={(e) =>
                                            updateList(setEducation)(idx, "details", e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                            <div className="admin-block-footer">
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() =>
                                        setEducation((prev) => moveItem(prev, idx, -1))
                                    }
                                    disabled={idx === 0}
                                >
                                    ↑ Subir
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() =>
                                        setEducation((prev) => moveItem(prev, idx, 1))
                                    }
                                    disabled={idx === education.length - 1}
                                >
                                    ↓ Descer
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                    onClick={() =>
                                        setEducation((prev) => prev.filter((_, i) => i !== idx))
                                    }
                                >
                                    Remover
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Certificações ({certifications.length})</h2>
                        <p>Licenças e certificados em destaque (link da credencial é opcional).</p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-ghost"
                        onClick={() =>
                            setCertifications((prev) => [
                                ...prev,
                                { title: "", issuer: "", date: "", credentialURL: "" },
                            ])
                        }
                    >
                        + Certificação
                    </button>
                </div>

                <div className="admin-repeat-list">
                    {certifications.map((cert, idx) => (
                        <div className="admin-repeat-block" key={idx}>
                            <div className="admin-form-grid">
                                <div className="admin-field">
                                    <label>Título *</label>
                                    <input
                                        type="text"
                                        value={cert.title}
                                        onChange={(e) =>
                                            updateList(setCertifications)(
                                                idx,
                                                "title",
                                                e.target.value
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Emissor *</label>
                                    <input
                                        type="text"
                                        value={cert.issuer}
                                        onChange={(e) =>
                                            updateList(setCertifications)(
                                                idx,
                                                "issuer",
                                                e.target.value
                                            )
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Data / Validade</label>
                                    <input
                                        type="text"
                                        value={cert.date || ""}
                                        onChange={(e) =>
                                            updateList(setCertifications)(
                                                idx,
                                                "date",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>URL da Credencial</label>
                                    <input
                                        type="url"
                                        value={cert.credentialURL || ""}
                                        onChange={(e) =>
                                            updateList(setCertifications)(
                                                idx,
                                                "credentialURL",
                                                e.target.value
                                            )
                                        }
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                            <div className="admin-block-footer">
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                    onClick={() =>
                                        setCertifications((prev) =>
                                            prev.filter((_, i) => i !== idx)
                                        )
                                    }
                                >
                                    Remover
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Comunidade &amp; Voluntariado ({community.length})</h2>
                        <p>Eventos, voluntariados, palestras e projetos de extensão.</p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-ghost"
                        onClick={() =>
                            setCommunity((prev) => [
                                ...prev,
                                { role: "", event: "", org: "", period: "" },
                            ])
                        }
                    >
                        + Atividade
                    </button>
                </div>

                <div className="admin-repeat-list">
                    {community.map((item, idx) => (
                        <div className="admin-repeat-block" key={idx}>
                            <div className="admin-form-grid">
                                <div className="admin-field">
                                    <label>Evento / Projeto *</label>
                                    <input
                                        type="text"
                                        value={item.event}
                                        onChange={(e) =>
                                            updateList(setCommunity)(idx, "event", e.target.value)
                                        }
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Papel *</label>
                                    <input
                                        type="text"
                                        value={item.role}
                                        onChange={(e) =>
                                            updateList(setCommunity)(idx, "role", e.target.value)
                                        }
                                        placeholder="Ex: Voluntária"
                                        required
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Organização</label>
                                    <input
                                        type="text"
                                        value={item.org || ""}
                                        onChange={(e) =>
                                            updateList(setCommunity)(idx, "org", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Período</label>
                                    <input
                                        type="text"
                                        value={item.period || ""}
                                        onChange={(e) =>
                                            updateList(setCommunity)(idx, "period", e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                            <div className="admin-block-footer">
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                    onClick={() =>
                                        setCommunity((prev) => prev.filter((_, i) => i !== idx))
                                    }
                                >
                                    Remover
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="admin-save-bar">
                <span>Clique em salvar para atualizar formação, certificações e comunidade.</span>
                <button
                    type="submit"
                    className="admin-btn admin-btn-primary"
                    disabled={isSaving}
                >
                    {isSaving ? "Salvando..." : "Salvar Formação & Mais"}
                </button>
            </div>
        </form>
    );
};

export default ContentEducationTab;
