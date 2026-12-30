import { z } from "zod";

const createGalleryValidation = z.object({
    title: z.string({error:"title is required!"})
        .trim()
        .min(1, { error: "Gallery title is required." })
        .max(150, { error: "Gallery title must be 150 characters or fewer." }),
    ocasion: z.string({ error: "Ocasion is required." })
        .trim()
        .min(1, { error: "Ocasion is required." })
        .max(150, { error: "Ocasion must be 150 characters or fewer." }),
    category: z.enum(["academic", "sports", "campus"], {
        error: "Category must be academic, sports, or campus.",
    }),
}).strict();

const updateGalleryValidation = createGalleryValidation.partial();

export { createGalleryValidation, updateGalleryValidation };
