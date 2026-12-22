import { Router } from "express";
import {
    createTechnology,
    findAllTechnology,
    findByNameTechnology,
    findByCategoryTechnology,
    updateTechnology,
    deleteTechnology,
    deleteTechnologyById,
} from "../controllers/technologies.controller.js";
import { validId, authMiddleware } from "../middlewares/global.middlewares.js";

const router = Router();

router.post("/", authMiddleware, createTechnology);
router.get("/", findAllTechnology);
router.get("/categoria/:category", findByCategoryTechnology);
router.get("/:name", findByNameTechnology);
router.patch("/:id", validId, authMiddleware, updateTechnology);
router.delete("/id/:id", validId, authMiddleware, deleteTechnologyById);
router.delete("/:name", authMiddleware, deleteTechnology);

export default router;
