import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createTrainingScheduleController,
    deleteTrainingScheduleController,
    getAllTrainingSchedulesController,
    getTrainingScheduleByIdController,
    updateTrainingScheduleController,
} from "../controller/controll.js";

const trainingScheduleRouter = express.Router();

trainingScheduleRouter.post(
    "/training-schedules",
    requireAccessToken,
    requireAdmin,
    createTrainingScheduleController,
);
trainingScheduleRouter.get(
    "/training-schedules",
    requireAccessToken,
    getAllTrainingSchedulesController,
);
trainingScheduleRouter.get(
    "/training-schedules/:id",
    requireAccessToken,
    getTrainingScheduleByIdController,
);
trainingScheduleRouter.patch(
    "/training-schedules/:id",
    requireAccessToken,
    requireAdmin,
    updateTrainingScheduleController,
);
trainingScheduleRouter.delete(
    "/training-schedules/:id",
    requireAccessToken,
    requireAdmin,
    deleteTrainingScheduleController,
);

export default trainingScheduleRouter;
