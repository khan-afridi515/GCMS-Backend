import { z } from "zod";

const achievementFields = {
    name: z.string({ error: "Name is required." })
        .trim()
        .min(1, { error: "Name is required." })
        .max(150, { error: "Name must be 150 characters or fewer." }),
    success: z.string({ error: "Success is required." })
        .trim()
        .min(1, { error: "Success is required." })
        .max(150, { error: "Success must be 150 characters or fewer." }),
    details: z.string({ error: "Details are required." })
        .trim()
        .min(1, { error: "Details are required." })
        .max(5000, { error: "Details must be 5000 characters or fewer." }),
};

const createAchievementValidation = z.object(achievementFields).strict();
const updateAchievementValidation = z.object(achievementFields).partial().strict();

export { createAchievementValidation, updateAchievementValidation };
