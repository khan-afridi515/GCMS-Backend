import {
    createTrainingSchedule,
    deleteTrainingSchedule,
    getAllTrainingSchedules,
    getTrainingScheduleById,
    updateTrainingSchedule,
} from "../repository/repository.js";

const createTrainingScheduleService = async (scheduleData) => {
    try {
        const schedule = await createTrainingSchedule(scheduleData);

        return {
            success: true,
            status: 201,
            message: "Training schedule created successfully.",
            data: schedule,
        };
    } catch (error) {
        throw error;
    }
};

const updateTrainingScheduleService = async (scheduleId, scheduleUpdates) => {
    try {
        const schedule = await updateTrainingSchedule(scheduleId, scheduleUpdates);

        if (!schedule) {
            return {
                success: false,
                status: 404,
                message: "Training schedule not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Training schedule updated successfully.",
            data: schedule,
        };
    } catch (error) {
        throw error;
    }
};

const getAllTrainingSchedulesService = async () => {
    try {
        const schedules = await getAllTrainingSchedules();

        return {
            success: true,
            status: 200,
            message: "Training schedules retrieved successfully.",
            data: schedules,
        };
    } catch (error) {
        throw error;
    }
};

const getTrainingScheduleByIdService = async (scheduleId) => {
    try {
        const schedule = await getTrainingScheduleById(scheduleId);

        if (!schedule) {
            return {
                success: false,
                status: 404,
                message: "Training schedule not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Training schedule retrieved successfully.",
            data: schedule,
        };
    } catch (error) {
        throw error;
    }
};

const deleteTrainingScheduleService = async (scheduleId) => {
    try {
        const schedule = await deleteTrainingSchedule(scheduleId);

        if (!schedule) {
            return {
                success: false,
                status: 404,
                message: "Training schedule not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Training schedule deleted successfully.",
        };
    } catch (error) {
        throw error;
    }
};

export {
    createTrainingScheduleService,
    deleteTrainingScheduleService,
    getAllTrainingSchedulesService,
    getTrainingScheduleByIdService,
    updateTrainingScheduleService,
};
