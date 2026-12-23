import {
    getContentService,
    upsertContentService,
} from "../services/content.service.js";

const ALLOWED_SECTIONS = [
    "sectionHeaders",
    "profile",
    "heroMetrics",
    "pillars",
    "experiences",
    "education",
    "certifications",
    "community",
];

export const getContent = async (_req, res) => {
    try {
        const content = await getContentService();
        if (!content) {
            return res.status(404).send({ message: "Conteúdo ainda não configurado." });
        }
        return res.status(200).send(content);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const updateContent = async (req, res) => {
    try {
        const payload = {};
        for (const section of ALLOWED_SECTIONS) {
            if (req.body[section] !== undefined) {
                payload[section] = req.body[section];
            }
        }

        if (Object.keys(payload).length === 0) {
            return res.status(400).send({
                message: "Envie pelo menos uma seção para atualização.",
            });
        }

        const updated = await upsertContentService(payload);
        return res.status(200).send({
            message: "Conteúdo do portfólio atualizado com sucesso!",
            content: updated,
        });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};
