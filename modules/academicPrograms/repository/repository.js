import AcademicProgram from "../model/model.js";

const createAcademicProgram = async (programData) => {
    const program = new AcademicProgram(programData);
    return program.save();
};

const updateAcademicProgram = async (programId, programUpdates) => {
    return AcademicProgram.findByIdAndUpdate(
        programId,
        { $set: programUpdates },
        { new: true, runValidators: true },
    );
};

const getAllAcademicPrograms = async () => {
    return AcademicProgram.find().sort({ createdAt: -1 });
};

const getAcademicProgramById = async (programId) => {
    return AcademicProgram.findById(programId);
};

const deleteAcademicProgram = async (programId) => {
    return AcademicProgram.findByIdAndDelete(programId);
};

export {
    createAcademicProgram,
    deleteAcademicProgram,
    getAcademicProgramById,
    getAllAcademicPrograms,
    updateAcademicProgram,
};