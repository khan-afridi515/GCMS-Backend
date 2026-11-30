import {
    createDepartmentService,
    deleteDepartmentService,
    getAllDepartmentsService,
    getDepartmentByIdService,
    updateDepartmentService,
} from "../services/service.js";
import {
    createDepartmentValidation,
    updateDepartmentValidation,
} from "../validation/validate.js";

const isValidDepartmentId = (departmentId) => /^[a-f\d]{24}$/i.test(departmentId);

const createDepartmentController = async (req, res) => {
    try {
        const result = createDepartmentValidation.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: result.error.issues.map((issue) => issue.message),
            });
        }

        const response = await createDepartmentService(result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to create department:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const updateDepartmentController = async (req, res) => {
    if (!isValidDepartmentId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid department ID is required.",
        });
    }

    try {
        const result = updateDepartmentValidation.safeParse(req.body ?? {});

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: result.error.issues.map((issue) => issue.message),
            });
        }

        if (Object.keys(result.data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one department field to update.",
            });
        }

        const response = await updateDepartmentService(req.params.id, result.data);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to update department:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getAllDepartmentsController = async (req, res) => {
    try {
        const response = await getAllDepartmentsService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve departments:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const getDepartmentByIdController = async (req, res) => {
    if (!isValidDepartmentId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid department ID is required.",
        });
    }

    try {
        const response = await getDepartmentByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve department:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

const deleteDepartmentController = async (req, res) => {
    if (!isValidDepartmentId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid department ID is required.",
        });
    }

    try {
        const response = await deleteDepartmentService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to delete department:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong!",
        });
    }
};

export {
    createDepartmentController,
    deleteDepartmentController,
    getAllDepartmentsController,
    getDepartmentByIdController,
    updateDepartmentController,
};
