import mongoose from "mongoose";

const trainingScheduleSchema = new mongoose.Schema(
    {
        day: {
            type: String,
            required: true,
            trim: true,
            maxlength: 30,
        },
        time: {
            type: String,
            required: true,
            trim: true,
            maxlength: 50,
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
