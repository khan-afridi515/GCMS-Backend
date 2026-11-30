import express from "express";
import { requireAccessToken } from "../../Authentication/middleware/auth.js";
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
    uploadActivityImage,
    createActivityController,
);
activityRouter.patch(
    "/activities/:id",
    requireAccessToken,
    uploadActivityImage,
    updateActivityController,
);
activityRouter.delete(
    "/activities/:id",
    requireAccessToken,
    deleteActivityController,
);

export default activityRouter;
