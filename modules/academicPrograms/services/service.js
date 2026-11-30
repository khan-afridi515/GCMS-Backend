import {
    createAcademicProgram,
    deleteAcademicProgram,
    getAcademicProgramById,
    getAllAcademicPrograms,
    updateAcademicProgram,
} from "../repository/repository.js";

const createAcademicProgramService = async (programData) => {
    try {
        const program = await createAcademicProgram(programData);

        return {
            success: true,
            status: 201,
            message: "Academic program created successfully.",
            data: program,
        };
    } catch (error) {
        throw error;
    }
};

const updateAcademicProgramService = async (programId, programUpdates) => {
    const program = await updateAcademicProgram(programId, programUpdates);

    if (!program) {
        return {
            success: false,
            status: 404,
            message: "Academic program not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Academic program updated successfully.",
        data: program,
    };
};

const getAllAcademicProgramsService = async () => {
    const programs = await getAllAcademicPrograms();

    return {
        success: true,
        status: 200,
        message: "Academic programs retrieved successfully.",
        data: programs,
    };
};

const getAcademicProgramByIdService = async (programId) => {
    const program = await getAcademicProgramById(programId);

    if (!program) {
        return {
            success: false,
            status: 404,
            message: "Academic program not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Academic program retrieved successfully.",
        data: program,
    };
};

const deleteAcademicProgramService = async (programId) => {
    const deletedProgram = await deleteAcademicProgram(programId);

    if (!deletedProgram) {
        return {
            success: false,
            status: 404,
            message: "Academic program not found.",
        };
    }

    return {
        success: true,
        status: 200,
        message: "Academic program deleted successfully.",
    };
};

export {
    createAcademicProgramService,
    deleteAcademicProgramService,
    getAcademicProgramByIdService,
    getAllAcademicProgramsService,
    updateAcademicProgramService,
};