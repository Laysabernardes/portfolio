import { Router } from "express";
import { getContent, updateContent } from "../controllers/content.controller.js";
import { authMiddleware } from "../middlewares/global.middlewares.js";

const router = Router();

router.get("/", getContent);
router.patch("/", authMiddleware, updateContent);

export default router;
