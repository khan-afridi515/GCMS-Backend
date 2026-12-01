import {
    createSportsFacility,
    deleteSportsFacility,
    getAllSportsFacilities,
    getSportsFacilityById,
    updateSportsFacility,
} from "../repository/repository.js";

const createSportsFacilityService = async (sportsFacilityData) => {
    try {
        const sportsFacility = await createSportsFacility(sportsFacilityData);

        return {
            success: true,
            status: 201,
            message: "Sports facility created successfully.",
            data: sportsFacility,
        };
    } catch (error) {
        throw error;
    }
};

const updateSportsFacilityService = async (sportsFacilityId, sportsFacilityUpdates) => {
    let sportsFacility;
    try {
        sportsFacility = await updateSportsFacility(sportsFacilityId, sportsFacilityUpdates);
         if (!sportsFacility) {
        return {
            success: false,
            status: 404,
            message: "Sports facility not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Sports facility updated successfully.",
        data: sportsFacility,
    };
    } catch (error) {
       throw error
    }

   
};

const getAllSportsFacilitiesService = async () => {
    try {
        const sportsFacilities = await getAllSportsFacilities();

        return {
            success: true,
            status: 200,
            message: "Sports facilities retrieved successfully.",
            data: sportsFacilities,
        };
    } catch (error) {
        throw new Error("Failed to retrieve sports facilities.", {
            cause: error,
        });
    }
};

const getSportsFacilityByIdService = async (sportsFacilityId) => {
    try {
        const sportsFacility = await getSportsFacilityById(sportsFacilityId);

        if (!sportsFacility) {
            return {
                success: false,
                status: 404,
                message: "Sports facility not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Sports facility retrieved successfully.",
            data: sportsFacility,
        };
    } catch (error) {
        throw new Error("Failed to retrieve sports facility.", {
            cause: error,
        });
    }
};

const deleteSportsFacilityService = async (sportsFacilityId) => {
    try {
        const sportsFacility = await deleteSportsFacility(sportsFacilityId);

        if (!sportsFacility) {
            return {
                success: false,
                status: 404,
                message: "Sports facility not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Sports facility deleted successfully.",
        };
    } catch (error) {
        throw error;
    }
};

export {
    createSportsFacilityService,
    deleteSportsFacilityService,
    getAllSportsFacilitiesService,
    getSportsFacilityByIdService,
    updateSportsFacilityService,
};
