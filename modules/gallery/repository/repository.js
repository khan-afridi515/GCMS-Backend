import Gallery from "../model/model.js";

const createGallery = async (galleryData) => {
    try {
        return await Gallery.create(galleryData);
    } catch (error) {
        throw error;
    }
};

const getAllGalleryItems = async () => {
    try {
        return await Gallery.find()
            .select("-imagePublicId")
            .sort({ createdAt: -1 });
    } catch (error) {
        throw error;
    }
};

const getGalleryItemById = async (galleryId) => {
    try {
        return await Gallery.findById(galleryId).select("-imagePublicId");
    } catch (error) {
        throw error;
    }
};

const findGalleryItemById = async (galleryId) => {
    try {
        return await Gallery.findById(galleryId);
    } catch (error) {
        throw error;
    }
};

const updateGallery = async (galleryId, galleryUpdates) => {
    try {
        return await Gallery.findByIdAndUpdate(
            galleryId,
            { $set: galleryUpdates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw error;
    }
};

const deleteGallery = async (galleryId) => {
    try {
        return await Gallery.findByIdAndDelete(galleryId);
    } catch (error) {
        throw error;
    }
};

export {
    createGallery,
    deleteGallery,
    findGalleryItemById,
    getAllGalleryItems,
    getGalleryItemById,
    updateGallery,
};
