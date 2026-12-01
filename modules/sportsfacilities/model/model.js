import mongoose from "mongoose";

const sportsFacilitySchema = new mongoose.Schema(
    {
        title: {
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
        facilities: {
            type: [{ type: String, trim: true, maxlength: 150 }],
            required: true,
            default: undefined,
        },
    },
    { timestamps: true },
);

export default mongoose.model("SportsFacility", sportsFacilitySchema);
