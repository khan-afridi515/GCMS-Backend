import express from "express";
import { requireAccessToken } from "../../Authentication/middleware/auth.js";
import {
    createDepartmentController,
    deleteDepartmentController,
    getAllDepartmentsController,
    getDepartmentByIdController,
    updateDepartmentController,
} from "../controller/controll.js";

const departmentRouter = express.Router();

departmentRouter.post("/departments", requireAccessToken, createDepartmentController);
departmentRouter.get("/departments", requireAccessToken, getAllDepartmentsController);
departmentRouter.get("/departments/:id", requireAccessToken, getDepartmentByIdController);
departmentRouter.patch("/departments/:id", requireAccessToken, updateDepartmentController);
departmentRouter.delete("/departments/:id", requireAccessToken, deleteDepartmentController);

export default departmentRouter;
