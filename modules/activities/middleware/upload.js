import multer from "multer";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

const imageUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: MAX_IMAGE_SIZE,
        files: 1,
    },
    fileFilter: (req, file, callback) => {
        if (!allowedImageTypes.has(file.mimetype)) {
            callback(new Error("Only JPEG, PNG, and WebP images are allowed."));
            return;
        }

        callback(null, true);
    },
});

const uploadActivityImage = (req, res, next) => {
    imageUpload.single("image")(req, res, (error) => {
        if (!error) {
            next();
            return;
        }

        if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                success: false,
                message: "Image must be 5 MB or smaller.",
            });
        }

        if (error instanceof multer.MulterError && error.code === "LIMIT_UNEXPECTED_FILE") {
            return res.status(400).json({
                success: false,
                message: "Upload one image using the 'image' field.",
            });
        }

        return res.status(400).json({
            success: false,
            message: error.message || "Invalid image upload.",
        });
    });
};

export { uploadActivityImage };
