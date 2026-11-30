import Faculty from "../model/model.js";

const createFaculty = async (facultyData) => {
    try {
        const faculty = new Faculty(facultyData);
        await faculty.save();

        return faculty;
    } catch (error) {
       throw error
    }
};

const findFacultyById = async (facultyId) => {
    try {
        return await Faculty.findById(facultyId);
    } catch (error) {
        if (error.name === "CastError") {
            throw new Error("The faculty ID is invalid.", { cause: error });
        }

        throw new Error("A database error occurred while finding the faculty member.", {
            cause: error,
        });
    }
};

const getAllFaculty = async () => {
    try {
        return await Faculty.find()
            .select("-imagePublicId")
            .sort({ createdAt: -1 });
    } catch (error) {
      throw error
    }
};

const getFacultyDetailsById = async (facultyId) => {
    try {
        return await Faculty.findById(facultyId).select("-imagePublicId");
    } catch (error) {
        if (error.name === "CastError") {
            throw new Error("The faculty ID is invalid.", { cause: error });
        }

        throw error
    }
};

const updateFacultyById = async (facultyId, updates) => {
    try {
        return await Faculty.findByIdAndUpdate(
            facultyId,
            { $set: updates },
            { new: true, runValidators: true },
        );
    } catch (error) {
        if (error.name === "ValidationError") {
            throw new Error("Faculty data failed database validation.", { cause: error });
        }

        if (error.name === "CastError") {
            throw new Error("The faculty ID is invalid.", { cause: error });
        }

       throw error
    }
};

const deleteFacultyById = async (facultyId) => {
    try {
        return await Faculty.findByIdAndDelete(facultyId);
    } catch (error) {
        if (error.name === "CastError") {
            throw new Error("The faculty ID is invalid.", { cause: error });
        }

        throw error;
    }
};

export {
    createFaculty,
    deleteFacultyById,
    findFacultyById,
    getAllFaculty,
    getFacultyDetailsById,
    updateFacultyById,
};