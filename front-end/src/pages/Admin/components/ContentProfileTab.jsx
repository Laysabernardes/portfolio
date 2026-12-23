import React, { useState, useEffect } from "react";
import SectionHeaderEditor from "./SectionHeaderEditor";

const moveItem = (list, index, delta) => {
    const next = [...list];
    const target = index + delta;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
};

const ContentProfileTab = ({ content, isSaving, onSave }) => {
    const [profile, setProfile] = useState(content.profile);
    const [aboutHeader, setAboutHeader] = useState(content.sectionHeaders?.about || {});
    const [contactHeader, setContactHeader] = useState(content.sectionHeaders?.contact || {});
    const [heroTagsText, setHeroTagsText] = useState("");
    const [metrics, setMetrics] = useState(content.heroMetrics || []);
    const [pillars, setPillars] = useState(content.pillars || []);

    useEffect(() => {
        setProfile(content.profile || {});
        setAboutHeader(content.sectionHeaders?.about || {});
        setContactHeader(content.sectionHeaders?.contact || {});
        setHeroTagsText((content.profile?.heroTags || []).join(", "));
        setMetrics(content.heroMetrics || []);
        setPillars(content.pillars || []);
    }, [content]);

    const handleProfileChange = (field) => (event) => {
        setProfile((prev) => ({ ...prev, [field]: event.target.value }));
    };

    const handleMetricChange = (idx, field, value) => {
        setMetrics((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const handlePillarChange = (idx, field, value) => {
        setPillars((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const heroTags = heroTagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

        const cleanMetrics = metrics.filter((m) => m.value.trim() && m.label.trim());
        const cleanPillars = pillars.filter((p) => p.title.trim() && p.description.trim());

        onSave({
            sectionHeaders: {
                ...(content.sectionHeaders || {}),
                about: aboutHeader,
                contact: contactHeader,
            },
            profile: {
                ...profile,
                heroTags,
                marqueeSpeed: Math.min(120, Math.max(10, Number(profile.marqueeSpeed) || 38)),
            },
            heroMetrics: cleanMetrics,
            pillars: cleanPillars,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="admin-cms-stack">
            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Identidade &amp; Hero</h2>
                        <p>Textos principais do topo, header e seção de apresentação.</p>
                    </div>
                </div>

                <div className="admin-form-grid">
                    <div className="admin-field">
                        <label htmlFor="pf-name">Nome completo</label>
                        <input
                            id="pf-name"
                            type="text"
                            value={profile.name || ""}
                            onChange={handleProfileChange("name")}
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-subtitle">Subtítulo (Header / Foto)</label>
                        <input
                            id="pf-subtitle"
                            type="text"
                            value={profile.headerSubtitle || ""}
                            onChange={handleProfileChange("headerSubtitle")}
                            placeholder="Ex: Dados & Analytics"
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-role">Cargo / Posicionamento (Hero)</label>
                        <input
                            id="pf-role"
                            type="text"
                            value={profile.role || ""}
                            onChange={handleProfileChange("role")}
                            placeholder="Ex: Analista de Dados Jr & Engenharia de Dados"
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-location">Localização</label>
                        <input
                            id="pf-location"
                            type="text"
                            value={profile.location || ""}
                            onChange={handleProfileChange("location")}
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-availability">Selo de disponibilidade</label>
                        <input
                            id="pf-availability"
                            type="text"
                            value={profile.availability || ""}
                            onChange={handleProfileChange("availability")}
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-shortbio">Resumo curto (Hero)</label>
                        <textarea
                            id="pf-shortbio"
                            rows="3"
                            value={profile.shortBio || ""}
                            onChange={handleProfileChange("shortBio")}
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-tags">
                            Stacks da barra animada do Hero (separadas por vírgula)
                        </label>
                        <input
                            id="pf-tags"
                            type="text"
                            value={heroTagsText}
                            onChange={(e) => setHeroTagsText(e.target.value)}
                            placeholder="SQL Server, Python, ETL, AWS S3, Modelagem"
                        />
                        <span className="admin-helper-text">
                            Cada item separado por vírgula aparece na faixa escura deslizante
                            logo abaixo do Hero.
                        </span>
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-marquee-speed">
                            Velocidade da barra animada:{" "}
                            <strong>{Number(profile.marqueeSpeed) || 38}s por ciclo</strong>{" "}
                            (menor = mais rápida · maior = mais lenta)
                        </label>
                        <input
                            id="pf-marquee-speed"
                            type="range"
                            min="12"
                            max="80"
                            step="2"
                            value={Number(profile.marqueeSpeed) || 38}
                            onChange={(e) =>
                                setProfile((prev) => ({
                                    ...prev,
                                    marqueeSpeed: Number(e.target.value),
                                }))
                            }
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-headline">Título da seção Sobre Mim</label>
                        <input
                            id="pf-headline"
                            type="text"
                            value={profile.headline || ""}
                            onChange={handleProfileChange("headline")}
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-summary">Texto completo (Sobre Mim)</label>
                        <textarea
                            id="pf-summary"
                            rows="4"
                            value={profile.summary || ""}
                            onChange={handleProfileChange("summary")}
                        />
                    </div>
                </div>
            </section>

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Contato, Currículo &amp; Fotos</h2>
                        <p>
                            Deixe os campos de foto ou currículo vazios para usar os arquivos
                            padrão incluídos no projeto.
                        </p>
                    </div>
                </div>

                <div className="admin-form-grid">
                    <div className="admin-field">
                        <label htmlFor="pf-email">E-mail</label>
                        <input
                            id="pf-email"
                            type="email"
                            value={profile.email || ""}
                            onChange={handleProfileChange("email")}
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-email-link">Link de contato do e-mail</label>
                        <input
                            id="pf-email-link"
                            type="url"
                            value={profile.emailLink || ""}
                            onChange={handleProfileChange("emailLink")}
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-linkedin">LinkedIn</label>
                        <input
                            id="pf-linkedin"
                            type="url"
                            value={profile.linkedin || ""}
                            onChange={handleProfileChange("linkedin")}
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-github">GitHub</label>
                        <input
                            id="pf-github"
                            type="url"
                            value={profile.github || ""}
                            onChange={handleProfileChange("github")}
                        />
                    </div>

                    <div className="admin-field admin-field-span-2">
                        <label htmlFor="pf-resume">URL do Currículo (PDF externo / Drive)</label>
                        <input
                            id="pf-resume"
                            type="url"
                            value={profile.resumeURL || ""}
                            onChange={handleProfileChange("resumeURL")}
                            placeholder="Opcional — vazio usa o curriculo-v6.pdf local"
                        />
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-photo-light">URL da foto (tema claro)</label>
                        <input
                            id="pf-photo-light"
                            type="url"
                            value={profile.photoLightURL || ""}
                            onChange={handleProfileChange("photoLightURL")}
                            placeholder="Opcional — vazio usa a foto padrão"
                        />
                        {profile.photoLightURL?.trim() && (
                            <div className="admin-icon-preview">
                                <img src={profile.photoLightURL.trim()} alt="Prévia tema claro" />
                            </div>
                        )}
                    </div>

                    <div className="admin-field">
                        <label htmlFor="pf-photo-dark">URL da foto (tema escuro)</label>
                        <input
                            id="pf-photo-dark"
                            type="url"
                            value={profile.photoDarkURL || ""}
                            onChange={handleProfileChange("photoDarkURL")}
                            placeholder="Opcional — vazio usa a foto padrão"
                        />
                        {profile.photoDarkURL?.trim() && (
                            <div className="admin-icon-preview">
                                <img src={profile.photoDarkURL.trim()} alt="Prévia tema escuro" />
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <section className="admin-cms-card">
                <div className="admin-cms-card-head">
                    <div>
                        <h2>Métricas do Hero ({metrics.length})</h2>
                        <p>Os cards de destaque exibidos logo abaixo da apresentação.</p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-ghost"
                        onClick={() => setMetrics((prev) => [...prev, { value: "", label: "" }])}
                    >
                        + Métrica
                    </button>
                </div>

                <div className="admin-repeat-list">
                    {metrics.map((metric, idx) => (
                        <div className="admin-repeat-row" key={idx}>
                            <input
                                type="text"
                                placeholder="Valor (ex: 2+ anos)"
                                value={metric.value}
                                onChange={(e) => handleMetricChange(idx, "value", e.target.value)}
                            />
                            <input
                                type="text"
                                placeholder="Descrição (ex: Dados na Frenet)"
                                value={metric.label}
                                onChange={(e) => handleMetricChange(idx, "label", e.target.value)}
                            />
                            <div className="admin-inline-actions">
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() => setMetrics((prev) => moveItem(prev, idx, -1))}
                                    disabled={idx === 0}
                                    aria-label="Mover para cima"
                                >
                                    ↑
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() => setMetrics((prev) => moveItem(prev, idx, 1))}
                                    disabled={idx === metrics.length - 1}
                                    aria-label="Mover para baixo"
                                >
                                    ↓
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                    onClick={() =>
                                        setMetrics((prev) => prev.filter((_, i) => i !== idx))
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
                        <h2>Pilares de Atuação ({pillars.length})</h2>
                        <p>Cards de especialidades exibidos na seção Sobre Mim.</p>
                    </div>
                    <button
                        type="button"
                        className="admin-btn admin-btn-sm admin-btn-ghost"
                        onClick={() =>
                            setPillars((prev) => [
                                ...prev,
                                {
                                    code: String(prev.length + 1).padStart(2, "0"),
                                    title: "",
                                    description: "",
                                },
                            ])
                        }
                    >
                        + Pilar
                    </button>
                </div>

                <div className="admin-repeat-list">
                    {pillars.map((pillar, idx) => (
                        <div className="admin-repeat-block" key={idx}>
                            <div className="admin-form-grid">
                                <div className="admin-field">
                                    <label>Código</label>
                                    <input
                                        type="text"
                                        value={pillar.code || ""}
                                        onChange={(e) =>
                                            handlePillarChange(idx, "code", e.target.value)
                                        }
                                        placeholder="01"
                                    />
                                </div>
                                <div className="admin-field">
                                    <label>Título</label>
                                    <input
                                        type="text"
                                        value={pillar.title}
                                        onChange={(e) =>
                                            handlePillarChange(idx, "title", e.target.value)
                                        }
                                    />
                                </div>
                                <div className="admin-field admin-field-span-2">
                                    <label>Descrição</label>
                                    <textarea
                                        rows="2"
                                        value={pillar.description}
                                        onChange={(e) =>
                                            handlePillarChange(idx, "description", e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                            <div className="admin-block-footer">
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() => setPillars((prev) => moveItem(prev, idx, -1))}
                                    disabled={idx === 0}
                                >
                                    ↑ Subir
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-ghost"
                                    onClick={() => setPillars((prev) => moveItem(prev, idx, 1))}
                                    disabled={idx === pillars.length - 1}
                                >
                                    ↓ Descer
                                </button>
                                <button
                                    type="button"
                                    className="admin-btn admin-btn-sm admin-btn-danger-soft"
                                    onClick={() =>
                                        setPillars((prev) => prev.filter((_, i) => i !== idx))
                                    }
                                >
                                    Remover
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <SectionHeaderEditor
                sectionTitle="Cabeçalho da seção Sobre Mim"
                description="Rótulo superior e título principal exibidos no bloco roxo."
                value={aboutHeader}
                showSubtitle={false}
                onChange={setAboutHeader}
            />

            <SectionHeaderEditor
                sectionTitle="Cabeçalho da seção Contato (Rodapé)"
                description="Textos de chamada exibidos no bloco final do portfólio."
                value={contactHeader}
                onChange={setContactHeader}
            />

            <div className="admin-save-bar">
                <span>As alterações aparecem imediatamente no portfólio público.</span>
                <button
                    type="submit"
                    className="admin-btn admin-btn-primary"
                    disabled={isSaving}
                >
                    {isSaving ? "Salvando..." : "Salvar Perfil & Sobre"}
                </button>
            </div>
        </form>
    );
};

export default ContentProfileTab;
