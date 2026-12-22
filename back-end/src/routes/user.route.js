import { Router } from "express";
import {
    createUser,
    findAllUser,
    findById,
    updateUser,
} from "../controllers/user.controller.js";
import {
    validId,
    authMiddleware,
    allowInitialSetupOrAuth,
} from "../middlewares/global.middlewares.js";

const router = Router();

router.post("/", allowInitialSetupOrAuth, createUser);
router.get("/", authMiddleware, findAllUser);
router.get("/me", authMiddleware, (req, res, next) => {
    req.params.id = req.userId;
    return findById(req, res, next);
});
router.get("/:id", validId, authMiddleware, findById);
router.patch("/:id", validId, authMiddleware, updateUser);

export default router;
