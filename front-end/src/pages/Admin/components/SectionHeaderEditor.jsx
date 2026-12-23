import React from "react";

const SectionHeaderEditor = ({
    sectionTitle = "Cabeçalho da Seção",
    description = "Edite o rótulo superior, o título principal e o subtítulo exibidos nesta seção.",
    value = {},
    showSubtitle = true,
    onChange,
    onSaveButton,
}) => {
    const handleField = (field) => (event) => {
        onChange({
            eyebrow: value.eyebrow || "",
            title: value.title || "",
            subtitle: value.subtitle || "",
            [field]: event.target.value,
        });
    };

    return (
        <section className="admin-cms-card">
            <div className="admin-cms-card-head">
                <div>
                    <h2>{sectionTitle}</h2>
                    <p>{description}</p>
                </div>
                {onSaveButton}
            </div>

            <div className="admin-form-grid">
                <div className="admin-field">
                    <label>Rótulo superior (eyebrow)</label>
                    <input
                        type="text"
                        value={value.eyebrow || ""}
                        onChange={handleField("eyebrow")}
                        placeholder="Ex: Trajetória"
                    />
                </div>
                <div className="admin-field">
                    <label>Título da seção</label>
                    <input
                        type="text"
                        value={value.title || ""}
                        onChange={handleField("title")}
                        placeholder="Ex: Experiência Profissional"
                    />
                </div>
                {showSubtitle && (
                    <div className="admin-field admin-field-span-2">
                        <label>Subtítulo / descrição</label>
                        <textarea
                            rows="2"
                            value={value.subtitle || ""}
                            onChange={handleField("subtitle")}
                            placeholder="Texto curto exibido logo abaixo do título da seção..."
                        />
                    </div>
                )}
            </div>
        </section>
    );
};

export default SectionHeaderEditor;
