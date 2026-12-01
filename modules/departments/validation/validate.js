import { z } from "zod";

const departmentFields = {
    name: z.string({error:"Department is required!"})
        .trim()
        .min(1, { error: "Department name is required." })
        .max(150, { error: "Department name must be 150 characters or fewer." }),
    details: z.string({error:"Department details is required"})
        .trim()
        .min(1, { error: "Department details are required." })
        .max(5000, { error: "Department details must be 5000 characters or fewer." }),
    head: z.string({error:"Department head name is required"})
        .trim()
        .min(1, { error: "Department head is required." })
        .max(150, { error: "Department head must be 150 characters or fewer." }),
};

const createDepartmentValidation = z.object(departmentFields).strict();
const updateDepartmentValidation = z.object(departmentFields).partial().strict();

export { createDepartmentValidation, updateDepartmentValidation };
