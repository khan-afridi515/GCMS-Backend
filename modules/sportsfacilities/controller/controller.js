import {
    createSportsFacilityService,
    deleteSportsFacilityService,
    getAllSportsFacilitiesService,
    getSportsFacilityByIdService,
    updateSportsFacilityService,
} from "../services/service.js";
import {
    createSportsFacilityValidation,
    updateSportsFacilityValidation,
} from "../validation/validate.js";

const createSportsFacilityController = async (req, res) => {
    const result = createSportsFacilityValidation.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createSportsFacilityService(result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create sports facility:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const isValidSportsFacilityId = (sportsFacilityId) => /^[a-f\d]{24}$/i.test(sportsFacilityId);

const getAllSportsFacilitiesController = async (req, res) => {
    try {
        const response = await getAllSportsFacilitiesService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve sports facilities:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const getSportsFacilityByIdController = async (req, res) => {
    if (!isValidSportsFacilityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid sports facility ID is required.",
        });
    }

    try {
        const response = await getSportsFacilityByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve sports facility:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const updateSportsFacilityController = async (req, res) => {
    if (!isValidSportsFacilityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid sports facility ID is required.",
        });
    }

    const result = updateSportsFacilityValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one sports facility field to update.",
        });
    }

    try {
        const response = await updateSportsFacilityService(req.params.id, result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update sports facility:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

const deleteSportsFacilityController = async (req, res) => {
    if (!isValidSportsFacilityId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid sports facility ID is required.",
        });
    }

    try {
        const response = await deleteSportsFacilityService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete sports facility:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong.",
        });
    }
};

export {
    createSportsFacilityController,
    deleteSportsFacilityController,
    getAllSportsFacilitiesController,
    getSportsFacilityByIdController,
    updateSportsFacilityController,
};
