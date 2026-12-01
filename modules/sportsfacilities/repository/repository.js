import SportsFacility from "../model/model.js";

const createSportsFacility = async (sportsFacilityData) => {
    try {
        return await SportsFacility.create(sportsFacilityData);
    } catch (error) {
        throw new Error("Failed to create sports facility in the database.", {
            cause: error,
        });
    }
};

const updateSportsFacility = async (sportsFacilityId, sportsFacilityUpdates) => {
    try {
        return await SportsFacility.findByIdAndUpdate(
            sportsFacilityId,
            { $set: sportsFacilityUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw new Error("Failed to update sports facility in the database.", {
            cause: error,
        });
    }
};

const getAllSportsFacilities = async () => {
    try {
        return await SportsFacility.find().sort({ createdAt: -1 });
    } catch (error) {
        throw new Error("Failed to retrieve sports facilities from the database.", {
            cause: error,
        });
    }
};

const getSportsFacilityById = async (sportsFacilityId) => {
    try {
        return await SportsFacility.findById(sportsFacilityId);
    } catch (error) {
        throw new Error("Failed to retrieve sports facility from the database.", {
            cause: error,
        });
    }
};

const deleteSportsFacility = async (sportsFacilityId) => {
    try {
        return await SportsFacility.findByIdAndDelete(sportsFacilityId);
    } catch (error) {
        throw error;
    }
};

export {
    createSportsFacility,
    deleteSportsFacility,
    getAllSportsFacilities,
    getSportsFacilityById,
    updateSportsFacility,
};
