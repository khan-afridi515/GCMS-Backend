import mongoose from "mongoose";

const academicProgramSchema = new mongoose.Schema(
    {
        duration: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        abbreviation: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50,
        },
        details: {
            type: String,
            required: true,
            trim: true,
            maxlength: 5000,
        },
    },
    { timestamps: true },
);

export default mongoose.model("AcademicProgram", academicProgramSchema);