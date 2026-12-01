import mongoose from "mongoose";

const shineStarSchema = new mongoose.Schema(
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
        position: {
            type: String,
            required: true,
            trim: true,
        },
    },
    { timestamps: true },
);

export default mongoose.model("ShineStar", shineStarSchema);
