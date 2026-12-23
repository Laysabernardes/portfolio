import mongoose from "mongoose";

const ProjectsSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            unique: true,
            trim: true,
            required: true,
        },
        description: {
            type: String,
            trim: true,
            required: true,
        },
        technologies: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Technologies",
            },
        ],
        repositoryURL: {
            type: String,
            trim: true,
            required: true,
        },
        demoURL: {
            type: String,
            trim: true,
            default: "",
        },
        value: {
            type: Number,
            required: true,
            default: 0,
        },
        image: {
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
        featured: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Projects = mongoose.model("Projects", ProjectsSchema);

export default Projects;
