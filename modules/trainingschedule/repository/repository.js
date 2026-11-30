import TrainingSchedule from "../model/model.js";

const createTrainingSchedule = async (scheduleData) => {
    try {
        return await TrainingSchedule.create(scheduleData);
    } catch (error) {
        throw error;
    }
};

const updateTrainingSchedule = async (scheduleId, scheduleUpdates) => {
    try {
        return await TrainingSchedule.findByIdAndUpdate(
            scheduleId,
            { $set: scheduleUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw error;
    }
};

const getAllTrainingSchedules = async () => {
    try {
        return await TrainingSchedule.find().sort({ createdAt: -1 });
    } catch (error) {
        throw error;
    }
};

const getTrainingScheduleById = async (scheduleId) => {
    try {
        return await TrainingSchedule.findById(scheduleId);
    } catch (error) {
        throw error;
    }
};

const deleteTrainingSchedule = async (scheduleId) => {
    try {
        return await TrainingSchedule.findByIdAndDelete(scheduleId);
    } catch (error) {
        throw error;
    }
};

export {
    createTrainingSchedule,
    deleteTrainingSchedule,
    getAllTrainingSchedules,
    getTrainingScheduleById,
    updateTrainingSchedule,
};
