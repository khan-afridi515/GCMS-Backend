import Department from "../model/model.js";

const createDepartment = async (departmentData) => {
    try {
        const department = await Department.create(departmentData);

        if (!department) {
            return {
                success: false,
                status: 500,
            };
        }

        return department;
    } catch (error) {
        throw error;
    }
};

const updateDepartment = async (departmentId, departmentData) => {
    try {
        return await Department.findByIdAndUpdate(
            departmentId,
            { $set: departmentData },
            { new: true, runValidators: true },
        );
    } catch (error) {
        throw error;
    }
};

const getAllDepartments = async () => {
    try {
        return await Department.find().sort({ createdAt: -1 });
    } catch (error) {
        throw error;
    }
};

const getDepartmentById = async (departmentId) => {
    try {
        return await Department.findById(departmentId);
    } catch (error) {
        throw error;
    }
};

const deleteDepartment = async (departmentId) => {
    try {
        return await Department.findByIdAndDelete(departmentId);
    } catch (error) {
        throw error;
    }
};

export {
    createDepartment,
    deleteDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
};
