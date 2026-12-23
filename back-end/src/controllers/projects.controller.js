import {
    createService,
    findAllService,
    findByIdService,
    findByCategory,
    deleteService,
    updateService,
    clearOtherFeaturedService,
} from "../services/projects.service.js";

export const create = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            repositoryURL,
            demoURL,
            value,
            image,
            category,
            featured,
        } = req.body;

        const hasValue = value !== undefined && value !== null && value !== "";

        if (
            !title ||
            !description ||
            !repositoryURL ||
            !image ||
            !category ||
            !hasValue
        ) {
            return res.status(400).send({
                message: "Preencha todos os campos obrigatórios!",
            });
        }

        const isFeatured = Boolean(featured);
        if (isFeatured) {
            await clearOtherFeaturedService();
        }

        const project = await createService({
            title,
            description,
            technologies: Array.isArray(technologies) ? technologies : [],
            repositoryURL,
            demoURL: demoURL || "",
            value: Number(value),
            image,
            category,
            featured: isFeatured,
        });

        if (!project) {
            return res.status(400).send({ message: "Erro ao criar o projeto." });
        }

        const populatedProject = await findByIdService(project._id);
        const technologyNames = (populatedProject.technologies || []).map(
            (tech) => tech.name
        );

        return res.status(201).send({
            message: "Projeto criado com sucesso!",
            project: {
                ...populatedProject.toObject(),
                technologyNames,
            },
        });
    } catch (err) {
        if (err.code === 11000) {
            return res
                .status(409)
                .send({ message: "Já existe um projeto com esse título." });
        }
        return res.status(500).send({ message: err.message });
    }
};

export const findAll = async (_req, res) => {
    try {
        const projects = await findAllService();
        return res.status(200).send(projects);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const findById = async (req, res) => {
    try {
        const project = await findByIdService(req.params.id);
        if (!project) {
            return res.status(404).send({ message: "Projeto não encontrado." });
        }
        return res.status(200).send(project);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const Category = async (req, res) => {
    try {
        const { category } = req.params;
        const projects = await findByCategory(category);
        if (!projects || projects.length === 0) {
            return res.status(404).send({ message: "Projeto não encontrado." });
        }
        return res.status(200).send(projects);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const updateProjects = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            repositoryURL,
            demoURL,
            value,
            image,
            category,
            featured,
        } = req.body;

        const dataToUpdate = {};
        if (title !== undefined) dataToUpdate.title = title;
        if (description !== undefined) dataToUpdate.description = description;
        if (technologies !== undefined) dataToUpdate.technologies = technologies;
        if (repositoryURL !== undefined) dataToUpdate.repositoryURL = repositoryURL;
        if (demoURL !== undefined) dataToUpdate.demoURL = demoURL;
        if (value !== undefined && value !== null && value !== "") {
            dataToUpdate.value = Number(value);
        }
        if (image !== undefined) dataToUpdate.image = image;
        if (category !== undefined) dataToUpdate.category = category;
        if (featured !== undefined) dataToUpdate.featured = Boolean(featured);

        if (Object.keys(dataToUpdate).length === 0) {
            return res.status(400).send({
                message: "Envie pelo menos um campo para a atualização.",
            });
        }

        if (dataToUpdate.featured === true) {
            await clearOtherFeaturedService(req.params.id);
        }

        const updatedProjects = await updateService(req.params.id, dataToUpdate);

        if (!updatedProjects) {
            return res.status(404).send({
                message: "Projeto não encontrado para atualização.",
            });
        }

        return res.status(200).send({
            message: "Projeto atualizado com sucesso!",
            updatedProjects,
        });
    } catch (err) {
        if (err.code === 11000) {
            return res
                .status(409)
                .send({ message: "Já existe um projeto com esse título." });
        }
        return res.status(500).send({ message: err.message });
    }
};

export const deleteProjects = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedProjects = await deleteService(id);
        if (!deletedProjects) {
            return res.status(404).send({ message: "Projeto não encontrado." });
        }

        return res.status(200).send({ message: "Projeto deletado com sucesso!" });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};
