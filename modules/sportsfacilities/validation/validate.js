import { z } from "zod";

const sportsFacilityFields = {
    title: z.string({ error: "Title is required." })
        .trim()
        .min(1, { error: "Title is required." })
        .max(150, { error: "Title must be 150 characters or fewer." }),
    details: z.string({ error: "Details are required." })
        .trim()
        .min(1, { error: "Details are required." })
        .max(5000, { error: "Details must be 5000 characters or fewer." }),
    facilities: z.array(
        z.string()
            .trim()
            .min(1, { error: "Facility names cannot be empty." })
            .max(150, { error: "Facility names must be 150 characters or fewer." }),
    )
        .min(1, { error: "At least one facility is required." })
        .max(50, { error: "No more than 50 facilities can be added." }),
};

const createSportsFacilityValidation = z.object(sportsFacilityFields).strict();
const updateSportsFacilityValidation = z.object(sportsFacilityFields).partial().strict();

export { createSportsFacilityValidation, updateSportsFacilityValidation };
