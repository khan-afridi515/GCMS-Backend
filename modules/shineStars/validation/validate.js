import { z } from "zod";

const shineStarFields = {
    name: z.string({ error: "Name is required." })
        .trim()
        .min(1, { error: "Name is required." })
        .max(150, { error: "Name must be 150 characters or fewer." }),
    position: z.string({ error: "Position is required." })
        .trim()
        .min(1, { error: "Position is required." })
        .max(150, { error: "Position must be 150 characters or fewer." }),
};

const createShineStarValidation = z.object(shineStarFields).strict();
const updateShineStarValidation = z.object(shineStarFields).partial().strict();

export { createShineStarValidation, updateShineStarValidation };
