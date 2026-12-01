import {
    createGalleryService,
    deleteGalleryService,
    getAllGalleryItemsService,
    getGalleryItemByIdService,
    updateGalleryService,
} from "../services/service.js";
import {
    createGalleryValidation,
    updateGalleryValidation,
} from "../validation/validate.js";

const isValidGalleryId = (galleryId) => /^[a-f\d]{24}$/i.test(galleryId);

const getAllGalleryItemsController = async (req, res) => {
    try {
        const response = await getAllGalleryItemsService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve gallery items:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getGalleryItemByIdController = async (req, res) => {
    if (!isValidGalleryId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid gallery item ID is required.",
        });
    }

    try {
        const response = await getGalleryItemByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve gallery item:", error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

const createGalleryController = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Gallery image is required.",
        });
    }

    const result = createGalleryValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createGalleryService(result.data, req.file.buffer);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create gallery item:", error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateGalleryController = async (req, res) => {
    if (!isValidGalleryId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid gallery item ID is required.",
        });
    }

    const result = updateGalleryValidation.safeParse(req.body ?? {});
    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0 && !req.file) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one gallery field or an image to update.",
        });
    }

    try {
        const response = await updateGalleryService(
            req.params.id,
            result.data,
            req.file?.buffer,
        );
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update gallery item:", error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteGalleryController = async (req, res) => {
    if (!isValidGalleryId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid gallery item ID is required.",
        });
    }

    try {
        const response = await deleteGalleryService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete gallery item:", error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

export {
    createGalleryController,
    deleteGalleryController,
    getAllGalleryItemsController,
    getGalleryItemByIdController,
    updateGalleryController,
};
