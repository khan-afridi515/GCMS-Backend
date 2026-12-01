import {
    createShineStarService,
    deleteShineStarService,
    getAllShineStarsService,
    getShineStarByIdService,
    updateShineStarService,
} from "../service/service.js";
import {
    createShineStarValidation,
    updateShineStarValidation,
} from "../validation/validate.js";

const isValidShineStarId = (shineStarId) => /^[a-f\d]{24}$/i.test(shineStarId);

const createShineStarController = async (req, res) => {
    const result = createShineStarValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createShineStarService(result.data, req.file?.buffer);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create shine star:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const updateShineStarController = async (req, res) => {
    if (!isValidShineStarId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid shine star ID is required.",
        });
    }

    const result = updateShineStarValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0 && !req.file) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one shine star field or an image to update.",
        });
    }

    try {
        const response = await updateShineStarService(
            req.params.id,
            result.data,
            req.file?.buffer,
        );
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update shine star:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const getAllShineStarsController = async (req, res) => {
    try {
        const response = await getAllShineStarsService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve shine stars:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const getShineStarByIdController = async (req, res) => {
    if (!isValidShineStarId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid shine star ID is required.",
        });
    }

    try {
        const response = await getShineStarByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve shine star:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const deleteShineStarController = async (req, res) => {
    if (!isValidShineStarId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid shine star ID is required.",
        });
    }

    try {
        const response = await deleteShineStarService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete shine star:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

export {
    createShineStarController,
    deleteShineStarController,
    getAllShineStarsController,
    getShineStarByIdController,
    updateShineStarController,
};
