import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByIdService } from "../services/user.service.js";
import User from "../models/User.js";

export const validId = (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send({ message: "ID inválido." });
        }
        return next();
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const authMiddleware = (req, res, next) => {
    try {
        const { authorization } = req.headers;

        if (!authorization) {
            return res.status(401).send({ message: "Token não fornecido." });
        }

        const parts = authorization.split(" ");
        if (parts.length !== 2) {
            return res.status(401).send({ message: "Token mal formatado." });
        }

        const [schema, token] = parts;
        if (schema !== "Bearer") {
            return res.status(401).send({ message: "Token mal formatado." });
        }

        jwt.verify(token, process.env.SECRET_JWT, async (err, decoded) => {
            if (err) {
                return res.status(401).send({ message: "Token inválido ou expirado." });
            }

            try {
                const user = await findByIdService(decoded.id);

                if (!user || !user.id) {
                    return res.status(401).send({ message: "Token inválido." });
                }

                req.userId = decoded.id;
                return next();
            } catch (dbErr) {
                return res.status(500).send({ message: dbErr.message });
            }
        });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

// Permite criar o primeiro usuário administrador sem token; após isso, exige autenticação.
export const allowInitialSetupOrAuth = async (req, res, next) => {
    try {
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            return next();
        }
        return authMiddleware(req, res, next);
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export const hashPasswordIfProvided = async (password) => {
    if (!password) return undefined;
    return bcrypt.hash(password, 10);
};
