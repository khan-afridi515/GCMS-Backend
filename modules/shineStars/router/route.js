import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createShineStarController,
    deleteShineStarController,
    getAllShineStarsController,
    getShineStarByIdController,
    updateShineStarController,
} from "../controller/controller.js";
import { uploadShineStarImage } from "../middleware/upload.js";

const shineStarRouter = express.Router();

shineStarRouter.post(
    "/shine-stars",
    requireAccessToken,
    requireAdmin,
    uploadShineStarImage,
    createShineStarController,
);
shineStarRouter.get("/shine-stars", requireAccessToken, getAllShineStarsController);
shineStarRouter.get("/shine-stars/:id", requireAccessToken, getShineStarByIdController);
shineStarRouter.patch(
    "/shine-stars/:id",
    requireAccessToken,
    requireAdmin,
    uploadShineStarImage,
    updateShineStarController,
);
shineStarRouter.delete("/shine-stars/:id", requireAccessToken, requireAdmin, deleteShineStarController);

export default shineStarRouter;
