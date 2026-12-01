import { z } from "zod";
import {
    createFacultyService,
    deleteFacultyService,
    getAllFacultyService,
    getFacultyByIdService,
    updateFacultyService,
} from "../services/service.js";

const isValidFacultyId = (facultyId) => /^[a-f\d]{24}$/i.test(facultyId);

const facultyFieldsValidation = z.object({
    name: z.string({error:"faculty name is required"}).trim().min(1, { error: "Name is required." }),
    experience: z.preprocess(
        (value) => typeof value === "string" && value.trim() !== "" ? Number(value) : value,
        z.number({ error: "Experience must be a number." }).min(0, {
            error: "Experience cannot be negative.",
        }),
    ),
    education: z.string({error:"faculty education is required"}).trim().min(1, { error: "Education is required." }),
    jobTitle: z.string({error:"faculty jobtitle is required"}).trim().min(1, { error: "Job title is required." }),
    responsibility: z.string({error:"faculty responsibility is required"}).trim().min(1, { error: "Responsibility is required." }),
    biography: z.string({error:"faculty biography is required"}).trim().min(1, { error: "Biography is required." }),
});

const createFacultyValidation = facultyFieldsValidation;
const updateFacultyValidation = facultyFieldsValidation.partial();

const createFacultyController = async (req, res) => {
    try {
        const result = createFacultyValidation.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: result.error.issues.map((issue) => issue.message),
            });
        }
        const faculty = await createFacultyService(result.data, req.file?.buffer);

        return res.status(201).json({
            success: true,
            message: "Faculty member created successfully.",
            data: faculty,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Something went wrong!",
        });
    }
};

const updateFacultyController = async (req, res) => {
    if (!isValidFacultyId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid faculty ID is required.",
        });
    }

    const result = updateFacultyValidation.safeParse(req.body ?? {});

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: result.error.issues.map((issue) => issue.message),
        });
    }

    if (Object.keys(result.data).length === 0 && !req.file) {
        return res.status(400).json({
            success: false,
            message: "Provide at least one faculty field or an image to update.",
        });
    }

    try {
        const response = await updateFacultyService(
            req.params.id,
            result.data,
            req.file?.buffer,
        );

        return res.status(response.status).json(response);
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Something went wrong!",
        });
    }
};

const getAllFacultyController = async (req, res) => {
    try {
        const response = await getAllFacultyService();
        return res.status(response.status).json(response);
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Something went wrong!",
        });
    }
};

const getFacultyByIdController = async (req, res) => {
    if (!isValidFacultyId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid faculty ID is required.",
        });
    }

    try {
        const response = await getFacultyByIdService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Something went wrong!",
        });
    }
};

const deleteFacultyController = async (req, res) => {
    if (!isValidFacultyId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "A valid faculty ID is required.",
        });
    }

    try {
        const response = await deleteFacultyService(req.params.id);
        return res.status(response.status).json(response);
    } catch (error) {
        return res.status(500).json({
            message: error.message || "Something went wrong!",
        });
    }
};

export {
    createFacultyController,
    deleteFacultyController,
    getAllFacultyController,
    getFacultyByIdController,
    updateFacultyController,
};