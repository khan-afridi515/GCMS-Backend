import { z } from "zod";

const createActivityValidation = z.object({
    name: z.string({error : "Program name is required"})
        .trim()
        .min(1, { error: "Activity name is required." })
        .max(150, { error: "Activity name must be 150 characters or fewer." }),
    details: z.string({error:"Program is required!"})
        .trim()
        .min(1, { error: "Activity details are required." })
        .max(5000, { error: "Activity details must be 5000 characters or fewer." }),
}).strict();

const updateActivityValidation = createActivityValidation.partial();

export { createActivityValidation, updateActivityValidation };
