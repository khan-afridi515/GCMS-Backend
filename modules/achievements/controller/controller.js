import {
    createAchievementService,
    deleteAchievementService,
    getAchievementByIdService,
    getAllAchievementsService,
    updateAchievementService,
} from "../services/service.js";
import {
    createAchievementValidation,
    updateAchievementValidation,
} from "../validation/validate.js";

const isValidAchievementId = (achievementId) => /^[a-f\d]{24}$/i.test(achievementId);

const createAchievementController = async (req, res) => {
    const result = createAchievementValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createAchievementService(result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create achievement:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "something went wrong!",
        });
    }
};

const getAllAchievementsController = async (req, res) => {
    try {
        const response = await getAllAchievementsService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve achievements:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "something went wrong!",
        });
    }
};

const getAchievementByIdController = async (req, res) => {
    if (!isValidAchievementId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid achievement ID is required.",
        });
    }

    try {
        const response = await getAchievementByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve achievement:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "something went wrong!",
        });
    }
};

const updateAchievementController = async (req, res) => {
    if (!isValidAchievementId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid achievement ID is required.",
        });
    }

    const result = updateAchievementValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one achievement field to update.",
        });
    }

    try {
        const response = await updateAchievementService(req.params.id, result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update achievement:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "something went wrong!",
        });
    }
};

const deleteAchievementController = async (req, res) => {
    if (!isValidAchievementId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid achievement ID is required.",
        });
    }

    try {
        const response = await deleteAchievementService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete achievement:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "something went wrong!",
        });
    }
};

export {
    createAchievementController,
    deleteAchievementController,
    getAchievementByIdController,
    getAllAchievementsController,
    updateAchievementController,
};
