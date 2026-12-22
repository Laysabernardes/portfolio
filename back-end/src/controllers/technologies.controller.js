import {
    createService,
    findAllService,
    findByName,
    findByCategory,
    deleteService,
    deleteByIdService,
    updateService,
} from "../services/technologies.service.js";

export const createTechnology = async (req, res) => {
    try {
        const { name, icon, nivel, category } = req.body;

        if (!name || !icon || !nivel || !category) {
            return res
                .status(400)
                .send({ message: "Preencha todos os campos para o registro." });
        }

        const technology = await createService({ name, icon, nivel, category });

        if (!technology) {
            return res.status(400).send({ message: "Erro ao criar a tecnologia." });
        }

        return res.status(201).send({
            message: "Tecnologia criada com sucesso!",
            technologies: {
                _id: technology._id,
                id: technology._id,
                name: technology.name,
                icon: technology.icon,
                nivel: technology.nivel,
                category: technology.category,
            },
        });
    } catch (err) {
        if (err.code === 11000) {
            return res
                .status(409)
                .send({ message: "Já existe uma tecnologia com esse nome." });
        }
        return res.status(500).send({ message: err.message });
    }
};

export const findAllTechnology = async (_req, res) => {
    try {
        const technologies = await findAllService();
        return res.status(200).send(technologies);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const findByNameTechnology = async (req, res) => {
    try {
        const { name } = req.params;
        const technologies = await findByName(name);
        if (!technologies || technologies.length === 0) {
            return res.status(404).send({ message: "Tecnologia não encontrada." });
        }
        return res.status(200).send(technologies);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const findByCategoryTechnology = async (req, res) => {
    try {
        const { category } = req.params;
        const technologies = await findByCategory(category);
        return res.status(200).send(technologies);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const updateTechnology = async (req, res) => {
    try {
        const { name, icon, nivel, category } = req.body;

        const dataToUpdate = {};
        if (name !== undefined) dataToUpdate.name = name;
        if (icon !== undefined) dataToUpdate.icon = icon;
        if (nivel !== undefined) dataToUpdate.nivel = nivel;
        if (category !== undefined) dataToUpdate.category = category;

        if (Object.keys(dataToUpdate).length === 0) {
            return res
                .status(400)
                .send({ message: "Envie pelo menos um campo para a atualização." });
        }

        const updatedTechnology = await updateService(req.params.id, dataToUpdate);

        if (!updatedTechnology) {
            return res
                .status(404)
                .send({ message: "Tecnologia não encontrada para atualização." });
        }

        return res.status(200).send({
            message: "Tecnologia atualizada com sucesso!",
            updatedTechnology,
        });
    } catch (err) {
        if (err.code === 11000) {
            return res
                .status(409)
                .send({ message: "Já existe uma tecnologia com esse nome." });
        }
        return res.status(500).send({ message: err.message });
    }
};

export const deleteTechnology = async (req, res) => {
    const { name } = req.params;
    try {
        const deletedTechnology = await deleteService(name);
        if (!deletedTechnology) {
            return res.status(404).send({ message: "Tecnologia não encontrada." });
        }

        return res.status(200).send({ message: "Tecnologia deletada com sucesso!" });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const deleteTechnologyById = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedTechnology = await deleteByIdService(id);
        if (!deletedTechnology) {
            return res.status(404).send({ message: "Tecnologia não encontrada." });
        }

        return res.status(200).send({ message: "Tecnologia deletada com sucesso!" });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};
