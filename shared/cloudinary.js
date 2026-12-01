import { v2 as cloudinary } from "cloudinary";

const getConfiguredCloudinary = () => {
    const config = {
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    };

    const missingConfig = Object.entries(config)
        .filter(([, value]) => !value)
        .map(([key]) => key);

    if (missingConfig.length > 0) {
        throw new Error(`Missing Cloudinary configuration: ${missingConfig.join(", ")}.`);
    }

    cloudinary.config(config);
    return cloudinary;
};

const uploadImage = async (imageBuffer, folder, imageType) => {
    const configuredCloudinary = getConfiguredCloudinary();

    return new Promise((resolve, reject) => {
        const uploadStream = configuredCloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    reject(new Error(`Cloudinary could not upload the ${imageType} image.`, {
                        cause: error,
                    }));
                    return;
                }

                if (!result?.secure_url || !result.public_id) {
                    reject(new Error(`Cloudinary returned an incomplete ${imageType} image upload result.`));
                    return;
                }

                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                });
            },
        );

        uploadStream.end(imageBuffer);
    });
};

const uploadFacultyImage = (imageBuffer) => uploadImage(imageBuffer, "faculty", "faculty");
const uploadActivityImage = (imageBuffer) => uploadImage(imageBuffer, "activities", "activity");
const uploadGalleryImage = (imageBuffer) => uploadImage(imageBuffer, "gallery", "gallery");
const uploadShineStarImage = (imageBuffer) => uploadImage(imageBuffer, "shine-stars", "shine star");

const deleteImage = async (publicId, imageType) => {
    const configuredCloudinary = getConfiguredCloudinary();
    const result = await configuredCloudinary.uploader.destroy(publicId, {
        resource_type: "image",
    });

    if (result.result !== "ok" && result.result !== "not found") {
        throw new Error(`Cloudinary could not remove the ${imageType} image.`);
    }
};

const deleteFacultyImage = (publicId) => deleteImage(publicId, "faculty");
const deleteActivityImage = (publicId) => deleteImage(publicId, "activity");
const deleteGalleryImage = (publicId) => deleteImage(publicId, "gallery");
const deleteShineStarImage = (publicId) => deleteImage(publicId, "shine star");

export {
    deleteActivityImage,
    deleteFacultyImage,
    deleteGalleryImage,
    deleteShineStarImage,
    uploadActivityImage,
    uploadFacultyImage,
    uploadGalleryImage,
    uploadShineStarImage,
};
