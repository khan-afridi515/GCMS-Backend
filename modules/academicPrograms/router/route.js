import express from "express";
import {
    createAcademicProgramController,
    deleteAcademicProgramController,
    getAcademicProgramByIdController,
    getAllAcademicProgramsController,
    updateAcademicProgramController,
} from "../controller/controll.js";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";

const academicProgramRouter = express.Router();

academicProgramRouter.post("/programs", requireAccessToken, requireAdmin, createAcademicProgramController);
academicProgramRouter.get("/programs", requireAccessToken, getAllAcademicProgramsController);
academicProgramRouter.get("/programs/:id", requireAccessToken, getAcademicProgramByIdController);
academicProgramRouter.patch("/programs/:id", requireAccessToken, requireAdmin, updateAcademicProgramController);
academicProgramRouter.delete("/programs/:id", requireAccessToken, requireAdmin, deleteAcademicProgramController);

export default academicProgramRouter;