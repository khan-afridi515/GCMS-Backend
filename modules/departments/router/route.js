import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createDepartmentController,
    deleteDepartmentController,
    getAllDepartmentsController,
    getDepartmentByIdController,
    updateDepartmentController,
} from "../controller/controll.js";

const departmentRouter = express.Router();

departmentRouter.post("/departments", requireAccessToken, requireAdmin, createDepartmentController);
departmentRouter.get("/departments", requireAccessToken, getAllDepartmentsController);
departmentRouter.get("/departments/:id", requireAccessToken, getDepartmentByIdController);
departmentRouter.patch("/departments/:id", requireAccessToken, requireAdmin, updateDepartmentController);
departmentRouter.delete("/departments/:id", requireAccessToken, requireAdmin, deleteDepartmentController);

export default departmentRouter;
