import {
    createActivityService,
    deleteActivityService,
    getActivityByIdService,
    getAllActivitiesService,
    updateActivityService,
} from "../services/service.js";
import {
    createActivityValidation,
    updateActivityValidation,
} from "../validation/validate.js";

const isValidActivityId = (activityId) => /^[a-f\d]{24}$/i.test(activityId);

const createActivityController = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Activity image is required.",
        });
    }

    const result = createActivityValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createActivityService(result.data, req.file.buffer);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create activity:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const updateActivityController = async (req, res) => {
    if (!isValidActivityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid activity ID is required.",
        });
    }

    const result = updateActivityValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0 && !req.file) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one activity field or an image to update.",
        });
    }

    try {
        const response = await updateActivityService(
            req.params.id,
            result.data,
            req.file?.buffer,
        );
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update activity:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getAllActivitiesController = async (req, res) => {
    try {
        const response = await getAllActivitiesService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve activities:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getActivityByIdController = async (req, res) => {
    if (!isValidActivityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid activity ID is required.",
        });
    }

    try {
        const response = await getActivityByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve activity:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const deleteActivityController = async (req, res) => {
    if (!isValidActivityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid activity ID is required.",
        });
    }

    try {
        const response = await deleteActivityService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete activity:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

export {
    createActivityController,
    deleteActivityController,
    getActivityByIdController,
    getAllActivitiesController,
    updateActivityController,
};
