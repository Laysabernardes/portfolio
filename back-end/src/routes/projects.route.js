import { Router } from "express";
import {
    create,
    findAll,
    findById,
    Category,
    updateProjects,
    deleteProjects,
} from "../controllers/projects.controller.js";
import { authMiddleware, validId } from "../middlewares/global.middlewares.js";

const router = Router();

router.post("/", authMiddleware, create);
router.get("/", findAll);
router.get("/id/:id", validId, findById);
router.get("/categoria/:category", Category);
router.get("/:category", Category);
router.patch("/:id", validId, authMiddleware, updateProjects);
router.delete("/:id", validId, authMiddleware, deleteProjects);

export default router;
