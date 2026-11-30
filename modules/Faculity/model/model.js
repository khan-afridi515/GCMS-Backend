import mongoose from "mongoose";

const facultySchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: false,
            trim: true,
        },
        imagePublicId: {
            type: String,
            required: false,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        experience: {
            type: Number,
            required: true,
            min: 0,
        },
        education: {
            type: String,
            required: true,
            trim: true,
        },
        jobTitle: {
            type: String,
            required: true,
            trim: true,
        },
        responsibility: {
            type: String,
            required: true,
            trim: true,
        },
        biography: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { timestamps: true },
);

export default mongoose.model("Faculty", facultySchema);