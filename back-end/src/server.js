import dotenv from "dotenv";
import app from "./app.js";
import connectDatabase from "./database/db.js";

dotenv.config();

const port = process.env.PORT || 3001;

const startServer = async () => {
    try {
        await connectDatabase();
        app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
    } catch (error) {
        console.error("Falha ao iniciar o servidor:", error.message);
        process.exit(1);
    }
};

startServer();
