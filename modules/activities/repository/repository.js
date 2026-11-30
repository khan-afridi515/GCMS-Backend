import Activity from "../model/model.js";

const createActivity = async (activityData) => {
    try {
        return await Activity.create(activityData);
    } catch (error) {
        throw new Error("Failed to create activity in the database.", {
            cause: error,
        });
    }
};

const findActivityById = async (activityId) => {
    try {
        return await Activity.findById(activityId);
    } catch (error) {
        throw new Error("Failed to find activity in the database.", {
            cause: error,
        });
    }
};

const updateActivity = async (activityId, activityUpdates) => {
    try {
        return await Activity.findByIdAndUpdate(
            activityId,
            { $set: activityUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw new Error("Failed to update activity in the database.", {
            cause: error,
        });
    }
};

const getAllActivities = async () => {
    try {
        return await Activity.find()
            .select("-imagePublicId")
            .sort({ createdAt: -1 });
    } catch (error) {
        throw new Error("Failed to retrieve activities from the database.", {
            cause: error,
        });
    }
};

const getActivityDetailsById = async (activityId) => {
    try {
        return await Activity.findById(activityId).select("-imagePublicId");
    } catch (error) {
        throw new Error("Failed to retrieve activity from the database.", {
            cause: error,
        });
    }
};

const deleteActivity = async (activityId) => {
    try {
        return await Activity.findByIdAndDelete(activityId);
    } catch (error) {
        throw new Error("Failed to delete activity from the database.", {
            cause: error,
        });
    }
};

export {
    createActivity,
    deleteActivity,
    findActivityById,
    getActivityDetailsById,
    getAllActivities,
    updateActivity,
};
