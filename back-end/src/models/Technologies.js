import mongoose from "mongoose";

const TechnologiesSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
            required: true,
        },
        icon: {
            type: String,
            trim: true,
            required: true,
        },
        nivel: {
            type: String,
            trim: true,
            required: true,
        },
        category: {
            type: String,
            lowercase: true,
            trim: true,
            required: true,
        },
    },
    { timestamps: true }
);

const Technologies = mongoose.model("Technologies", TechnologiesSchema);

export default Technologies;
