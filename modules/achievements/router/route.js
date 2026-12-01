import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createAchievementController,
    deleteAchievementController,
    getAchievementByIdController,
    getAllAchievementsController,
    updateAchievementController,
} from "../controller/controller.js";

const achievementRouter = express.Router();

achievementRouter.post("/achievements", requireAccessToken, requireAdmin, createAchievementController);
achievementRouter.get("/achievements", requireAccessToken, getAllAchievementsController);
achievementRouter.get("/achievements/:id", requireAccessToken, getAchievementByIdController);
achievementRouter.patch("/achievements/:id", requireAccessToken, requireAdmin, updateAchievementController);
achievementRouter.delete("/achievements/:id", requireAccessToken, requireAdmin, deleteAchievementController);

export default achievementRouter;
