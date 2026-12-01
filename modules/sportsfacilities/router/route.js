import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createSportsFacilityController,
    deleteSportsFacilityController,
    getAllSportsFacilitiesController,
    getSportsFacilityByIdController,
    updateSportsFacilityController,
} from "../controller/controller.js";

const sportsFacilityRouter = express.Router();

sportsFacilityRouter.post(
    "/sports-facilities",
    requireAccessToken,
    requireAdmin,
    createSportsFacilityController,
);
sportsFacilityRouter.get(
    "/sports-facilities",
    requireAccessToken,
    getAllSportsFacilitiesController,
);
sportsFacilityRouter.get(
    "/sports-facilities/:id",
    requireAccessToken,
    getSportsFacilityByIdController,
);
sportsFacilityRouter.patch(
    "/sports-facilities/:id",
    requireAccessToken,
    requireAdmin,
    updateSportsFacilityController,
);
sportsFacilityRouter.delete(
    "/sports-facilities/:id",
    requireAccessToken,
    requireAdmin,
    deleteSportsFacilityController,
);

export default sportsFacilityRouter;
