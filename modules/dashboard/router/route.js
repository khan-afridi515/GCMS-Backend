import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import { getDashboardController } from "../controller/controller.js";


const dashboardRouter = express.Router();

dashboardRouter.get("/dashboard", requireAccessToken, requireAdmin, getDashboardController);

export default dashboardRouter;
