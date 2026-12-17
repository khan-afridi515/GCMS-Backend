import {
    createActivity,
    deleteActivity,
    findActivityById,
    getActivityDetailsById,
    getAllActivities,
    updateActivity,
} from "../repository/repository.js";
import {
    deleteActivityImage,
    uploadActivityImage,
} from "../../../shared/cloudinary.js";

const createActivityService = async (activityData, imageBuffer) => {
    let uploadedImage;

    try{
        if (imageBuffer) {
            uploadedImage = await uploadActivityImage(imageBuffer);
        }

        const activity = await createActivity({
            ...activityData,
            ...(uploadedImage
                ? { image: uploadedImage.url, imagePublicId: uploadedImage.publicId }
                : {}),
        });

        return {
            success: true,
            status: 201,
            message: "Activity created successfully.",
            data: activity,
        };
    }
    catch(error){
        if (uploadedImage?.publicId) {
            try {
                await deleteActivityImage(uploadedImage.publicId);
            } catch (cleanupError) {
                console.error("Failed to clean up the uploaded activity image:", cleanupError);
            }
        }

        throw error
    }
};

const cleanUpActivityImage = async (publicId, reason) => {
    try {
        await deleteActivityImage(publicId);
        return true;
    } catch (error) {
        console.error(`Failed to ${reason} activity image:`, error);
        return false;
    }
};

const updateActivityService = async (activityId, activityData, imageBuffer) => {
    const existingActivity = await findActivityById(activityId);

    if (!existingActivity) {
        return {
            success: false,
            status: 404,
            message: "Activity not found.",
        };
    }

    let uploadedImage;
    let updatedActivity;
    try {
        const updates = { ...activityData };

        if (imageBuffer) {
            uploadedImage = await uploadActivityImage(imageBuffer);
            updates.image = uploadedImage.url;
            updates.imagePublicId = uploadedImage.publicId;
        }

        updatedActivity = await updateActivity(activityId, updates);
    } catch (error) {
        if (uploadedImage?.publicId) {
            await cleanUpActivityImage(uploadedImage.publicId, "clean up");
        }
        throw error;
    }

    if (!updatedActivity) {
        const imageCleanupFailed = uploadedImage
            && !await cleanUpActivityImage(uploadedImage.publicId, "clean up");

        return {
            success: false,
            status: 404,
            message: "Activity not found.",
            ...(imageCleanupFailed
                ? { warning: "The activity was not updated, and its uploaded image could not be removed." }
                : {}),
        };
    }

    let imageCleanupWarning;
    if (uploadedImage && existingActivity.imagePublicId) {
        const imageRemoved = await cleanUpActivityImage(
            existingActivity.imagePublicId,
            "remove the previous",
        );
        if (!imageRemoved) {
            imageCleanupWarning = "The activity was updated, but its previous image could not be removed from Cloudinary.";
        }
    }

    return {
        success: true,
        status: 200,
        message: "Activity updated successfully.",
        data: updatedActivity,
        ...(imageCleanupWarning ? { warning: imageCleanupWarning } : {}),
    };
};

const getAllActivitiesService = async () => {
    const activities = await getAllActivities();

    return {
        success: true,
        status: 200,
        message: "Activities retrieved successfully.",
        data: activities,
    };
};

const getActivityByIdService = async (activityId) => {
    const activity = await getActivityDetailsById(activityId);

    if (!activity) {
        return {
            success: false,
            status: 404,
            message: "Activity not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Activity retrieved successfully.",
        data: activity,
    };
};

const deleteActivityService = async (activityId) => {
    const activity = await deleteActivity(activityId);

    if (!activity) {
        return {
            success: false,
            status: 404,
            message: "Activity not found.",
        };
    }

    let imageCleanupWarning;
    if (activity.imagePublicId) {
        const imageRemoved = await cleanUpActivityImage(
            activity.imagePublicId,
            "remove",
        );
        if (!imageRemoved) {
            imageCleanupWarning = "The activity was deleted, but its image could not be removed from Cloudinary.";
        }
    } else if (activity.image) {
        imageCleanupWarning = "The activity was deleted, but its image has no Cloudinary public ID for cleanup.";
    }

    return {
        success: true,
        status: 200,
        message: "Activity deleted successfully.",
        ...(imageCleanupWarning ? { warning: imageCleanupWarning } : {}),
    };
};

export {
    createActivityService,
    deleteActivityService,
    getActivityByIdService,
    getAllActivitiesService,
    updateActivityService,
};
