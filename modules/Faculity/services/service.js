import {
    createFaculty,
    deleteFacultyById,
    findFacultyById,
    getAllFaculty,
    getFacultyDetailsById,
    updateFacultyById,
} from "../repository/repo.js";
import { deleteFacultyImage, uploadFacultyImage } from "../../../shared/cloudinary.js";

const cleanUpImage = async (publicId, reason) => {
    try {
        await deleteFacultyImage(publicId);
        return true;
    } catch (error) {
        console.error(`Failed to ${reason} faculty image:`, error);
        return false;
    }
};

const createFacultyService = async (facultyData, imageBuffer) => {
    let uploadedImage;

    try {
        const facultyToSave = { ...facultyData };

        if (imageBuffer) {
            uploadedImage = await uploadFacultyImage(imageBuffer);
            facultyToSave.image = uploadedImage.url;
            facultyToSave.imagePublicId = uploadedImage.publicId;
        }

        return await createFaculty(facultyToSave);
    } catch (error) {
       throw error
    }
};

const updateFacultyService = async (facultyId, updates, imageBuffer) => {
    let uploadedImage;

    try {
        const existingFaculty = await findFacultyById(facultyId);

        if (!existingFaculty) {
            return {
                success: false,
                status: 404,
                message: "Faculty member not found.",
            };
        }

        const facultyUpdates = { ...updates };

        if (imageBuffer) {
            uploadedImage = await uploadFacultyImage(imageBuffer);
            facultyUpdates.image = uploadedImage.url;
            facultyUpdates.imagePublicId = uploadedImage.publicId;
        }

        const updatedFaculty = await updateFacultyById(facultyId, facultyUpdates);

        if (!updatedFaculty) {
            if (uploadedImage) {
                await cleanUpImage(uploadedImage.publicId, "clean up");
            }

            return {
                success: false,
                status: 404,
                message: "Faculty member not found.",
            };
        }

        if (uploadedImage && existingFaculty.imagePublicId) {
            await cleanUpImage(existingFaculty.imagePublicId, "remove the previous");
        }

        return {
            success: true,
            status: 200,
            message: "Faculty member updated successfully.",
            data: updatedFaculty,
        };
    } catch (error) {
       throw error
    }
};

const getAllFacultyService = async () => {
    try {
        const facultyMembers = await getAllFaculty();

        return {
            success: true,
            status: 200,
            message: "Faculty members retrieved successfully.",
            data: facultyMembers,
        };
    } catch (error) {
       throw error
    }
};

const getFacultyByIdService = async (facultyId) => {
    try {
        const faculty = await getFacultyDetailsById(facultyId);

        if (!faculty) {
            return {
                success: false,
                status: 404,
                message: "Faculty member not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Faculty member retrieved successfully.",
            data: faculty,
        };
    } catch (error) {
        throw error
    }
};

const deleteFacultyService = async (facultyId) => {
    try {
        const deletedFaculty = await deleteFacultyById(facultyId);

        if (!deletedFaculty) {
            return {
                success: false,
                status: 404,
                message: "Faculty member not found.",
            };
        }

        let imageCleanupWarning;

        if (deletedFaculty.imagePublicId) {
            const imageRemoved = await cleanUpImage(
                deletedFaculty.imagePublicId,
                "remove",
            );

            if (!imageRemoved) {
                imageCleanupWarning = "The faculty member was deleted, but its image could not be removed from Cloudinary.";
            }
        } else if (deletedFaculty.image) {
            imageCleanupWarning = "The faculty member was deleted, but its image has no Cloudinary public ID for cleanup.";
        }

        return {
            success: true,
            status: 200,
            message: "Faculty member deleted successfully.",
            ...(imageCleanupWarning ? { warning: imageCleanupWarning } : {}),
        };
    } catch (error) {
        throw error
    }
};

export {
    createFacultyService,
    deleteFacultyService,
    getAllFacultyService,
    getFacultyByIdService,
    updateFacultyService,
};