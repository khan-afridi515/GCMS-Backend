import mongoose from "mongoose";
import { maxLength } from "zod";

const achievementSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        success: {
            type: String,
            required: true,
            maxLength:150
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

export default mongoose.model("Achievement", achievementSchema);
