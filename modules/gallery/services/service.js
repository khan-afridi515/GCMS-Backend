import {
    deleteGalleryImage,
    uploadGalleryImage,
} from "../../../shared/cloudinary.js";
import {
    createGallery,
    deleteGallery,
    findGalleryItemById,
    getAllGalleryItems,
    getGalleryItemById,
    updateGallery,
} from "../repository/repository.js";

const toPublicGalleryItem = (galleryItem) => {
    const data = galleryItem.toObject();
    delete data.imagePublicId;
    return data;
};

const createGalleryService = async (galleryData, imageBuffer) => {
    let uploadedImage;

    try {
        uploadedImage = await uploadGalleryImage(imageBuffer);
        const galleryItem = await createGallery({
            ...galleryData,
            image: uploadedImage.url,
            imagePublicId: uploadedImage.publicId,
        });

        return {
            success: true,
            status: 201,
            message: "Gallery item created successfully.",
            data: toPublicGalleryItem(galleryItem),
        };
    } catch (error) {
        if (uploadedImage) {
            await deleteGalleryImage(uploadedImage.publicId).catch((cleanupError) => {
                console.error("Failed to clean up the uploaded gallery image:", cleanupError);
            });
        }
        throw error;
    }
};

const getAllGalleryItemsService = async () => {
    try {
        const galleryItems = await getAllGalleryItems();

        if (galleryItems.length === 0) {
            return {
                success: false,
                status: 402,
                message: "No Gallery Item found!",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Gallery items retrieved successfully.",
            data: galleryItems,
        };
    } catch (error) {
        throw error;
    }
};

const getGalleryItemByIdService = async (galleryId) => {
    try {
        const galleryItem = await getGalleryItemById(galleryId);

        if (!galleryItem) {
            const error = new Error("Gallery item not found.");
            error.statusCode = 404;
            throw error;
        }

        return {
            success: true,
            status: 200,
            message: "Gallery item retrieved successfully.",
            data: galleryItem,
        };
    } catch (error) {
        throw error;
    }
};

const updateGalleryService = async (galleryId, galleryData, imageBuffer) => {
    let uploadedImage;
    try {
        const existingGalleryItem = await findGalleryItemById(galleryId);

        if (!existingGalleryItem) {
            const error = new Error("Gallery item not found.");
            error.statusCode = 404;
            throw error;
        }

        if (imageBuffer) {
            uploadedImage = await uploadGalleryImage(imageBuffer);
        }

        const updates = { ...galleryData };
        if (uploadedImage) {
            updates.image = uploadedImage.url;
            updates.imagePublicId = uploadedImage.publicId;
        }

        const updatedGalleryItem = await updateGallery(galleryId, updates);
        if (!updatedGalleryItem) {
            const error = new Error("Gallery item not found.");
            error.statusCode = 404;
            throw error;
        }

        if (uploadedImage && existingGalleryItem.imagePublicId) {
            deleteGalleryImage(existingGalleryItem.imagePublicId).catch((error) => {
                console.error("Failed to remove the previous gallery image:", error);
            });
        }

        return {
            success: true,
            status: 200,
            message: "Gallery item updated successfully.",
            data: toPublicGalleryItem(updatedGalleryItem),
        };
    } catch (error) {
        if (uploadedImage) {
            await deleteGalleryImage(uploadedImage.publicId).catch((cleanupError) => {
                console.error("Failed to clean up the uploaded gallery image:", cleanupError);
            });
        }
        throw error;
    }
};

const deleteGalleryService = async (galleryId) => {
    try {
        const galleryItem = await deleteGallery(galleryId);

        if (!galleryItem) {
            const error = new Error("Gallery item not found.");
            error.statusCode = 404;
            throw error;
        }

        if (galleryItem.imagePublicId) {
            deleteGalleryImage(galleryItem.imagePublicId).catch((error) => {
                console.error("Failed to remove the deleted gallery image:", error);
            });
        }

        return {
            success: true,
            status: 200,
            message: "Gallery item deleted successfully.",
        };
    } catch (error) {
        throw error;
    }
};

export {
    createGalleryService,
    deleteGalleryService,
    getAllGalleryItemsService,
    getGalleryItemByIdService,
    updateGalleryService,
};
