import express from "express";
import {
    createAcademicProgramController,
    deleteAcademicProgramController,
    getAcademicProgramByIdController,
    getAllAcademicProgramsController,
    updateAcademicProgramController,
} from "../controller/controll.js";
import { requireAccessToken } from "../../Authentication/middleware/auth.js";

const academicProgramRouter = express.Router();

academicProgramRouter.post("/programs", requireAccessToken, createAcademicProgramController);
academicProgramRouter.get("/programs", requireAccessToken, getAllAcademicProgramsController);
academicProgramRouter.get("/programs/:id", requireAccessToken, getAcademicProgramByIdController);
academicProgramRouter.patch("/programs/:id", requireAccessToken, updateAcademicProgramController);
academicProgramRouter.delete("/programs/:id", requireAccessToken, deleteAcademicProgramController);

export default academicProgramRouter;