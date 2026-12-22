import {
    createService,
    findAllService,
    findByIdService,
    updateService,
} from "../services/user.service.js";
import { hashPasswordIfProvided } from "../middlewares/global.middlewares.js";

export const createUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res
                .status(400)
                .send({ message: "Preencha todos os campos para o registro." });
        }

        const user = await createService({ username, email, password });

        if (!user) {
            return res.status(400).send({ message: "Erro ao criar o usuário." });
        }

        return res.status(201).send({
            message: "Usuário criado com sucesso!",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).send({ message: "E-mail já cadastrado." });
        }
        return res.status(500).send({ message: err.message });
    }
};

export const findAllUser = async (_req, res) => {
    try {
        const users = await findAllService();
        return res.status(200).send(users);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const findById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).send({ message: "Informe o campo ID." });
        }

        const user = await findByIdService(id);

        if (!user) {
            return res.status(404).send({ message: "Usuário não encontrado." });
        }

        return res.status(200).send(user);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username && !email && !password) {
            return res
                .status(400)
                .send({ message: "Envie pelo menos um campo para a atualização." });
        }

        const { id } = req.params;
        const dataToUpdate = {};
        if (username) dataToUpdate.username = username;
        if (email) dataToUpdate.email = email;
        if (password) {
            dataToUpdate.password = await hashPasswordIfProvided(password);
        }

        const updatedUser = await updateService(id, dataToUpdate);

        if (!updatedUser) {
            return res.status(404).send({ message: "Usuário não encontrado." });
        }

        return res.status(200).send({
            message: "Usuário atualizado com sucesso!",
            user: updatedUser,
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).send({ message: "E-mail já cadastrado." });
        }
        return res.status(500).send({ message: err.message });
    }
};
