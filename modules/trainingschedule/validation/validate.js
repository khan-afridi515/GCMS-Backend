import { z } from "zod";

const trainingScheduleFields = {
    day: z.string()
        .trim()
        .min(1, { error: "Day is required." })
        .max(30, { error: "Day must be 30 characters or fewer." }),
    time: z.string()
        .trim()
        .min(1, { error: "Time is required." })
        .max(50, { error: "Time must be 50 characters or fewer." }),
    sport: z.string()
        .trim()
        .min(1, { error: "Sport is required." })
        .max(100, { error: "Sport must be 100 characters or fewer." }),
    venue: z.string()
        .trim()
        .min(1, { error: "Venue is required." })
        .max(150, { error: "Venue must be 150 characters or fewer." }),
};

const createTrainingScheduleValidation = z.object(trainingScheduleFields).strict();
const updateTrainingScheduleValidation = z.object(trainingScheduleFields).partial().strict();

export {
    createTrainingScheduleValidation,
    updateTrainingScheduleValidation,
};
