import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: false,
            trim: true,
        },
        imagePublicId: {
            type: String,
            required: false,
            trim: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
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

export default mongoose.model("Activity", activitySchema);
