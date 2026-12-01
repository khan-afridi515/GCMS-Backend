import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createActivityController,
    deleteActivityController,
    getActivityByIdController,
    getAllActivitiesController,
    updateActivityController,
} from "../controller/controller.js";
import { uploadActivityImage } from "../middleware/upload.js";

const activityRouter = express.Router();

activityRouter.get("/activities", requireAccessToken, getAllActivitiesController);
activityRouter.get("/activities/:id", requireAccessToken, getActivityByIdController);
activityRouter.post(
    "/activities",
    requireAccessToken,
    requireAdmin,
    uploadActivityImage,
    createActivityController,
);
activityRouter.patch(
    "/activities/:id",
    requireAccessToken,
    requireAdmin,
    uploadActivityImage,
    updateActivityController,
);
activityRouter.delete(
    "/activities/:id",
    requireAccessToken,
    requireAdmin,
    deleteActivityController,
);

export default activityRouter;
