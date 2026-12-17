import {
    createAcademicProgramService,
    deleteAcademicProgramService,
    getAcademicProgramByIdService,
    getAllAcademicProgramsService,
    updateAcademicProgramService,
} from "../services/service.js";
import {
    createAcademicProgramValidation,
    updateAcademicProgramValidation,
} from "../validation/validate.js";

const isValidProgramId = (programId) => /^[a-f\d]{24}$/i.test(programId);

const createAcademicProgramController = async (req, res) => {
    console.log("resbody", req.body);
    const result = createAcademicProgramValidation.safeParse(req.body);

    console.log("result", result);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    try {
        const response = await createAcademicProgramService(result.data);

        console.log("response", response)
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create academic program:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const updateAcademicProgramController = async (req, res) => {
    if (!isValidProgramId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid academic program ID is required.",
        });
    }

    const result = updateAcademicProgramValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one academic program field to update.",
        });
    }

    try {
        const response = await updateAcademicProgramService(req.params.id, result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update academic program:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred while updating the academic program.",
        });
    }
};

const getAllAcademicProgramsController = async (req, res) => {
    try {
        const response = await getAllAcademicProgramsService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve academic programs:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred while retrieving academic programs.",
        });
    }
};

const getAcademicProgramByIdController = async (req, res) => {
    if (!isValidProgramId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid academic program ID is required.",
        });
    }

    try {
        const response = await getAcademicProgramByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve academic program:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred while retrieving the academic program.",
        });
    }
};

const deleteAcademicProgramController = async (req, res) => {
    if (!isValidProgramId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid academic program ID is required.",
        });
    }

    try {
        const response = await deleteAcademicProgramService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete academic program:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred while deleting the academic program.",
        });
    }
};



export {
    createAcademicProgramController,
    deleteAcademicProgramController,
    getAcademicProgramByIdController,
    getAllAcademicProgramsController,
    updateAcademicProgramController,
};