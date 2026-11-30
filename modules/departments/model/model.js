import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
    {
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
        head: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
    },
    { timestamps: true },
);

export default mongoose.model("Department", departmentSchema);
