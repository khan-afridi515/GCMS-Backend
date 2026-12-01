import express from "express";
import { requireAccessToken, requireAdmin } from "../../Authentication/middleware/auth.js";
import {
    createGalleryController,
    deleteGalleryController,
    getAllGalleryItemsController,
    getGalleryItemByIdController,
    updateGalleryController,
} from "../controller/controller.js";
import { uploadGalleryImage } from "../middleware/upload.js";

const galleryRouter = express.Router();

galleryRouter.get("/gallery", requireAccessToken, getAllGalleryItemsController);
galleryRouter.get("/gallery/:id", requireAccessToken, getGalleryItemByIdController);
galleryRouter.post(
    "/gallery",
    requireAccessToken,
    requireAdmin,
    uploadGalleryImage,
    createGalleryController,
);
galleryRouter.patch(
    "/gallery/:id",
    requireAccessToken,
    requireAdmin,
    uploadGalleryImage,
    updateGalleryController,
);
galleryRouter.delete(
    "/gallery/:id",
    requireAccessToken,
    requireAdmin,
    deleteGalleryController,
);

export default galleryRouter;
