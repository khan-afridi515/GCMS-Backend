import Achievement from "../model/model.js";

const createAchievement = async (achievementData) => {
    try {
        const achievement = new Achievement(achievementData);
        return achievement.save();
    }
    catch (error) {
        throw error
    }

};

const getAllAchievements = async () => {
    try {
        return await Achievement.find().sort({ createdAt: -1 });
    } catch (error) {
        throw error;
    }
};

const getAchievementById = async (achievementId) => {
    try {
        return await Achievement.findById(achievementId);
    } catch (error) {
        throw error;
    }
};

const updateAchievement = async (achievementId, achievementUpdates) => {
    try {
        return await Achievement.findByIdAndUpdate(
            achievementId,
            { $set: achievementUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw error;
    }
};

const deleteAchievement = async (achievementId) => {
    try {
        return await Achievement.findByIdAndDelete(achievementId);
    } catch (error) {
        throw error;
    }
};

export {
    createAchievement,
    deleteAchievement,
    getAchievementById,
    getAllAchievements,
    updateAchievement,
};
