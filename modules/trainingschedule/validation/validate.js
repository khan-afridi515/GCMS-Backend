import { z } from "zod";

const trainingScheduleFields = {
    day: z.string({error:"Day is required"})
        .trim()
        .min(1, { error: "Day is required." })
        .max(30, { error: "Day must be 30 characters or fewer." }),
    startTime: z.string({error:"startTime is required"})
        .trim()
        .min(1, { error: "startTime is required." })
        .max(50, { error: "startTime must be 50 characters or fewer." }),
     endTime: z.string({error:"endTime is required"})
        .trim()
        .min(1, { error: "endTime is required." })
        .max(50, { error: "endTime must be 50 characters or fewer." }),
    sport: z.string({error:"sport is required"})
        .trim()
        .min(1, { error: "Sport is required." })
        .max(100, { error: "Sport must be 100 characters or fewer." }),
    venue: z.string({error:"Venue is required"})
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
