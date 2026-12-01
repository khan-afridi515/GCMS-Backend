import { z } from "zod";

const academicProgramFields = {
    duration: z.string({error:"duration is required!"})
        .trim()
        .min(1, { error: "Duration is required." })
        .max(100, { error: "Duration must be 100 characters or fewer." }),
    name: z.string({error:"Name is required"})
        .trim()
        .min(1, { error: "Name is required." })
        .max(150, { error: "Name must be 150 characters or fewer." }),
    abbreviation: z.string({error:"Abbreviation is required"})
        .trim()
        .min(1, { error: "Abbreviation is required." })
        .max(50, { error: "Abbreviation must be 50 characters or fewer." }),
    details: z.string({error:"details are required"})
        .trim()
        .min(1, { error: "Details are required." })
        .max(5000, { error: "Details must be 5000 characters or fewer." }),
};

const createAcademicProgramValidation = z.object(academicProgramFields).strict();
const updateAcademicProgramValidation = z.object(academicProgramFields).partial().strict();

export { createAcademicProgramValidation, updateAcademicProgramValidation };