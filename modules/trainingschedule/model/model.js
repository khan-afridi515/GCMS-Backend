import mongoose from "mongoose";
import { maxLength } from "zod";

const trainingScheduleSchema = new mongoose.Schema(
    {
        day: {
            type: String,
            required: true,
            trim: true,
            maxlength: 30,
        },
        startTime: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50,
        },
        endTime:{
            type : String,
            required:true,
            trim:true,
            maxLength:50
        },
        sport: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },
        venue: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
    },
    { timestamps: true },
);

export default mongoose.model("TrainingSchedule", trainingScheduleSchema);
