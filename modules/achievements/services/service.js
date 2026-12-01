import {
    createAchievement,
    deleteAchievement,
    getAchievementById,
    getAllAchievements,
    updateAchievement,
} from "../repository/repository.js";

const createAchievementService = async (achievementData) => {
    try{
         const achievement = await createAchievement(achievementData);

    return {
        success: true,
        status: 201,
        message: "Achievement created successfully.",
        data: achievement,
    };
    }
    catch(error){
        throw error
    }
};

const getAllAchievementsService = async () => {
    try {
        const achievements = await getAllAchievements();

        return {
            success: true,
            status: 200,
            message: "Achievements retrieved successfully.",
            data: achievements,
        };
    } catch (error) {
        throw error;
    }
};

const getAchievementByIdService = async (achievementId) => {
    try {
        const achievement = await getAchievementById(achievementId);

        if (!achievement) {
            return {
                success: false,
                status: 404,
                message: "Achievement not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Achievement retrieved successfully.",
            data: achievement,
        };
    } catch (error) {
        throw error;
    }
};

const updateAchievementService = async (achievementId, achievementUpdates) => {
    try {
        const achievement = await updateAchievement(achievementId, achievementUpdates);

        if (!achievement) {
            return {
                success: false,
                status: 404,
                message: "Achievement not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Achievement updated successfully.",
            data: achievement,
        };
    } catch (error) {
        throw error;
    }
};

const deleteAchievementService = async (achievementId) => {
    try {
        const achievement = await deleteAchievement(achievementId);

        if (!achievement) {
            return {
                success: false,
                status: 404,
                message: "Achievement not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Achievement deleted successfully.",
        };
    } catch (error) {
        throw error;
    }
};

export {
    createAchievementService,
    deleteAchievementService,
    getAchievementByIdService,
    getAllAchievementsService,
    updateAchievementService,
};
