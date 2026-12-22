import mongoose from "mongoose";

const connectDatabase = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("Variável de ambiente MONGODB_URI não configurada.");
    }

    console.log("Aguarde enquanto a conexão com o banco de dados é estabelecida...");
    await mongoose.connect(uri);
    console.log("Conexão com o MongoDB Atlas estabelecida.");
};

export default connectDatabase;
