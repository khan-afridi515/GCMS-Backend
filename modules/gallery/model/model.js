import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
            trim: true,
        },
        imagePublicId: {
            type: String,
            required: true,
            trim: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        ocasion: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150,
        },
        category: {
            type: String,
            required: true,
            enum: ["academic", "sports", "campus"],
        },
    },
    { timestamps: true },
);

export default mongoose.model("Gallery", gallerySchema);
