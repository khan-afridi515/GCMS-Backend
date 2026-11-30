import {
    createDepartment,
    deleteDepartment,
    getAllDepartments,
    getDepartmentById,
    updateDepartment,
} from "../repository/repository.js";

const createDepartmentService = async (departmentData) => {
    try {
        const department = await createDepartment(departmentData);

        if (!department || department.success === false) {
            return {
                success: false,
                status: department?.status || 500,
                message: "Department could not be created.",
            };
        }

        return {
            success: true,
            status: 201,
            message: "Department created successfully.",
            data: department,
        };
    } catch (error) {
        throw error;
    }
};

const updateDepartmentService = async (departmentId, departmentData) => {
    try {
        const department = await updateDepartment(departmentId, departmentData);

        if (!department) {
            return {
                success: false,
                status: 404,
                message: "Department not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Department updated successfully.",
            data: department,
        };
    } catch (error) {
        throw error;
    }
};

const getAllDepartmentsService = async () => {
    try {
        const departments = await getAllDepartments();

        return {
            success: true,
            status: 200,
            message: "Departments retrieved successfully.",
            data: departments,
        };
    } catch (error) {
        throw error;
    }
};

const getDepartmentByIdService = async (departmentId) => {
    try {
        const department = await getDepartmentById(departmentId);

        if (!department) {
            return {
                success: false,
                status: 404,
                message: "Department not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Department retrieved successfully.",
            data: department,
        };
    } catch (error) {
        throw error;
    }
};

const deleteDepartmentService = async (departmentId) => {
    try {
        const department = await deleteDepartment(departmentId);

        if (!department) {
            return {
                success: false,
                status: 404,
                message: "Department not found.",
            };
        }

        return {
            success: true,
            status: 200,
            message: "Department deleted successfully.",
        };
    } catch (error) {
        throw error;
    }
};

export {
    createDepartmentService,
    deleteDepartmentService,
    getAllDepartmentsService,
    getDepartmentByIdService,
    updateDepartmentService,
};
