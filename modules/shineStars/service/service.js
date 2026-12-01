import {
    deleteShineStarImage,
    uploadShineStarImage,
} from "../../../shared/cloudinary.js";
import {
    createShineStar,
    deleteShineStar,
    findShineStarById,
    getAllShineStars,
    getShineStarDetailsById,
    updateShineStar,
} from "../repository/repository.js";

const createShineStarService = async (shineStarData, imageBuffer) => {
    let uploadedImage;

    try {
        if (imageBuffer) {
            uploadedImage = await uploadShineStarImage(imageBuffer);
        }

        const shineStar = await createShineStar({
            ...shineStarData,
            ...(uploadedImage
                ? { image: uploadedImage.url, imagePublicId: uploadedImage.publicId }
                : {}),
        });

        return {
            success: true,
            status: 201,
            message: "Shine star created successfully.",
            data: shineStar,
        };
    } catch (error) {
        if (uploadedImage?.publicId) {
            try {
                await deleteShineStarImage(uploadedImage.publicId);
            } catch (cleanupError) {
                console.error("Failed to clean up the uploaded shine star image:", cleanupError);
            }
        }

        throw error;
    }
};

const cleanUpShineStarImage = async (publicId, reason) => {
    try {
        await deleteShineStarImage(publicId);
        return true;
    } catch (error) {
        console.error(`Failed to ${reason} shine star image:`, error);
        return false;
    }
};

const updateShineStarService = async (shineStarId, shineStarData, imageBuffer) => {
    const existingShineStar = await findShineStarById(shineStarId);

    if (!existingShineStar) {
        return {
            success: false,
            status: 404,
            message: "Shine star not found.",
        };
    }

    let uploadedImage;
    let updatedShineStar;
    try {
        const updates = { ...shineStarData };

        if (imageBuffer) {
            uploadedImage = await uploadShineStarImage(imageBuffer);
            updates.image = uploadedImage.url;
            updates.imagePublicId = uploadedImage.publicId;
        }

        updatedShineStar = await updateShineStar(shineStarId, updates);
    } catch (error) {
        if (uploadedImage?.publicId) {
            await cleanUpShineStarImage(uploadedImage.publicId, "clean up");
        }
        throw error;
    }

    if (!updatedShineStar) {
        const imageCleanupFailed = uploadedImage
            && !await cleanUpShineStarImage(uploadedImage.publicId, "clean up");

        return {
            success: false,
            status: 404,
            message: "Shine star not found.",
            ...(imageCleanupFailed
                ? { warning: "The shine star was not updated, and its uploaded image could not be removed." }
                : {}),
        };
    }

    let imageCleanupWarning;
    if (uploadedImage && existingShineStar.imagePublicId) {
        const imageRemoved = await cleanUpShineStarImage(
            existingShineStar.imagePublicId,
            "remove the previous",
        );
        if (!imageRemoved) {
            imageCleanupWarning = "The shine star was updated, but its previous image could not be removed from Cloudinary.";
        }
    }

    return {
        success: true,
        status: 200,
        message: "Shine star updated successfully.",
        data: updatedShineStar,
        ...(imageCleanupWarning ? { warning: imageCleanupWarning } : {}),
    };
};

const getAllShineStarsService = async () => {
    const shineStars = await getAllShineStars();

    return {
        success: true,
        status: 200,
        message: "Shine stars retrieved successfully.",
        data: shineStars,
    };
};

const getShineStarByIdService = async (shineStarId) => {
    const shineStar = await getShineStarDetailsById(shineStarId);

    if (!shineStar) {
        return {
            success: false,
            status: 404,
            message: "Shine star not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Shine star retrieved successfully.",
        data: shineStar,
    };
};

const deleteShineStarService = async (shineStarId) => {
    try {
        const shineStar = await deleteShineStar(shineStarId);

        if (!shineStar) {
            return {
                success: false,
                status: 404,
                message: "Shine star not found.",
            };
        }

        let imageCleanupWarning;
        if (shineStar.imagePublicId) {
            const imageRemoved = await cleanUpShineStarImage(
                shineStar.imagePublicId,
                "remove",
            );
            if (!imageRemoved) {
                imageCleanupWarning = "The shine star was deleted, but its image could not be removed from Cloudinary.";
            }
        }

        return {
            success: true,
            status: 200,
            message: "Shine star deleted successfully.",
            ...(imageCleanupWarning ? { warning: imageCleanupWarning } : {}),
        };
    } catch (error) {
        throw error
    }
};

export {
    createShineStarService,
    deleteShineStarService,
    getAllShineStarsService,
    getShineStarByIdService,
    updateShineStarService,
};
