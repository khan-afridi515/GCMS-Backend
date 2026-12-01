import express from "express";
import {
    createFacultyController,
    deleteFacultyController,
    getAllFacultyController,
    getFacultyByIdController,
    updateFacultyController,
} from "../controller/controll.js";
import { uploadFacultyImage } from "../middleware/upload.js";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";

const facultyRouter = express.Router();

facultyRouter.get("/faculty", requireAccessToken, getAllFacultyController);
facultyRouter.get("/faculty/:id", requireAccessToken, getFacultyByIdController);
facultyRouter.delete("/faculty/:id", requireAccessToken, requireAdmin, deleteFacultyController);
facultyRouter.post(
    "/faculty",
    requireAccessToken,
    requireAdmin,
    uploadFacultyImage,
    createFacultyController,
);
facultyRouter.patch(
    "/faculty/:id",
    requireAccessToken,
    requireAdmin,
    uploadFacultyImage,
    updateFacultyController,
);

export default facultyRouter;