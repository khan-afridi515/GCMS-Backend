import express from "express";
import { requireAccessToken } from "../../Authentication/middleware/auth.js";
import { getDashboardController } from "../controller/controller.js";

const dashboardRouter = express.Router();

dashboardRouter.get("/dashboard", requireAccessToken, getDashboardController);

export default dashboardRouter;
