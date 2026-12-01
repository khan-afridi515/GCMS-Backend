import ShineStar from "../model/model.js";

const createShineStar = async (shineStarData) => {
    try {
        return await ShineStar.create(shineStarData);
    } catch (error) {
      throw error
    }
};

const findShineStarById = async (shineStarId) => {
    try {
        return await ShineStar.findById(shineStarId);
    } catch (error) {
      throw error
    }
};

const updateShineStar = async (shineStarId, shineStarUpdates) => {
    try {
        return await ShineStar.findByIdAndUpdate(
            shineStarId,
            { $set: shineStarUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
       throw error
    }
};

const getAllShineStars = async () => {
    try {
        return await ShineStar.find()
            .select("-imagePublicId")
            .sort({ createdAt: -1 });
    } catch (error) {
        throw new Error("Failed to retrieve shine stars from the database.", {
            cause: error,
        });
    }
};

const getShineStarDetailsById = async (shineStarId) => {
    try {
        return await ShineStar.findById(shineStarId).select("-imagePublicId");
    } catch (error) {
        throw new Error("Failed to retrieve shine star from the database.", {
            cause: error,
        });
    }
};

const deleteShineStar = async (shineStarId) => {
    try {
        return await ShineStar.findByIdAndDelete(shineStarId);
    } catch (error) {
        throw error
    }
};

export {
    createShineStar,
    deleteShineStar,
    findShineStarById,
    getAllShineStars,
    getShineStarDetailsById,
    updateShineStar,
};
