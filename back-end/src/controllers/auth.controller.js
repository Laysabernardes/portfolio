import bcrypt from "bcryptjs";
import { loginService, generateToken } from "../services/auth.service.js";

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).send({ message: "Informe e-mail e senha." });
        }

        const user = await loginService(email.trim().toLowerCase());

        if (!user) {
            return res.status(401).send({ message: "Usuário ou senha inválidos." });
        }

        const passwordIsValid = await bcrypt.compare(password, user.password);

        if (!passwordIsValid) {
            return res.status(401).send({ message: "Usuário ou senha inválidos." });
        }

        const token = generateToken(user.id);
        return res.send({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (err) {
        return res.status(500).send({ message: err.message });
    }
};

export { login };
