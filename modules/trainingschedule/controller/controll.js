import {
    createTrainingScheduleService,
    deleteTrainingScheduleService,
    getAllTrainingSchedulesService,
    getTrainingScheduleByIdService,
    updateTrainingScheduleService,
} from "../services/service.js";
import {
    createTrainingScheduleValidation,
    updateTrainingScheduleValidation,
} from "../validation/validate.js";

const createTrainingScheduleController = async (req, res) => {
    const result = createTrainingScheduleValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createTrainingScheduleService(result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create training schedule:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const updateTrainingScheduleController = async (req, res) => {
    try {
        if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "A valid training schedule ID is required.",
            });
        }

        const result = updateTrainingScheduleValidation.safeParse(req.body ?? {});

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: result.error.issues.map((issue) => issue.message),
            });
        }

        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one training schedule field to update.",
            });
        }

        const response = await updateTrainingScheduleService(req.params.id, result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: Object.values(error.errors).map((issue) => issue.message),
            });
        }

        console.error("Failed to update training schedule:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getAllTrainingSchedulesController = async (req, res) => {
    try {
        const response = await getAllTrainingSchedulesService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve training schedules:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getTrainingScheduleByIdController = async (req, res) => {
    try {
        if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "A valid training schedule ID is required.",
            });
        }

        const response = await getTrainingScheduleByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve training schedule:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const deleteTrainingScheduleController = async (req, res) => {
    try {
        if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "A valid training schedule ID is required.",
            });
        }

        const response = await deleteTrainingScheduleService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete training schedule:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

export {
    createTrainingScheduleController,
    deleteTrainingScheduleController,
    getAllTrainingSchedulesController,
    getTrainingScheduleByIdController,
    updateTrainingScheduleController,
};
