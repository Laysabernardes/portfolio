import express from "express";
import cors from "cors";

import userRoute from "./routes/user.route.js";
import authRoute from "./routes/auth.route.js";
import technologiesRoute from "./routes/technologies.route.js";
import projectsRoute from "./routes/projects.route.js";
import contentRoute from "./routes/content.route.js";
import swaggerRoute from "./routes/swagger.router.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    res.status(200).send({ status: "ok" });
});

app.use("/user", userRoute);
app.use("/auth", authRoute);
app.use("/tec", technologiesRoute);
app.use("/proj", projectsRoute);
app.use("/content", contentRoute);
app.use("/doc", swaggerRoute);

app.use((_req, res) => {
    res.status(404).send({ message: "Rota não encontrada." });
});

app.use((err, _req, res, _next) => {
    console.error("Erro inesperado:", err);
    res.status(err.status || 500).send({
        message: err.message || "Erro interno do servidor.",
    });
});

export default app;
