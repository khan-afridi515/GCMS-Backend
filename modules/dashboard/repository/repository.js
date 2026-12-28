import Faculty from "../../Faculity/model/model.js";
import AcademicProgram from "../../academicPrograms/model/model.js";
import Department from "../../departments/model/model.js";

const getDashboardData = async () => {
    const [
        totalFaculty,
        totalPrograms,
        totalDepartments,
        departments,
        facultyByDepartment,
        facultyByJobTitle,
        programsByDuration,
    ] = await Promise.all([
        Faculty.countDocuments(),
        AcademicProgram.countDocuments(),
        Department.countDocuments(),
        Department.find().select("name -_id").sort({ name: 1 }).lean(),
        Faculty.aggregate([
            { $group: { _id: "$department", count: { $sum: 1 } } },
        ]),
        Faculty.aggregate([
            { $group: { _id: "$jobTitle", count: { $sum: 1 } } },
            { $sort: { _id: 1 } },
        ]),
        AcademicProgram.aggregate([
            { $group: { _id: "$duration", count: { $sum: 1 } } },
            { $sort: { _id: 1 } },
        ]),
    ]);

    const programCountsByDuration = new Map();
    for (const { _id, count } of programsByDuration) {
        const key = String(_id ?? "").trim().toLowerCase();
        programCountsByDuration.set(
            key,
            (programCountsByDuration.get(key) ?? 0) + count,
        );
    }

    const facultyCountsByDepartment = new Map();
    for (const { _id, count } of facultyByDepartment) {
        const key = String(_id ?? "").trim().toLowerCase();
        facultyCountsByDepartment.set(
            key,
            (facultyCountsByDepartment.get(key) ?? 0) + count,
        );
    }
    const departmentNames = new Set(
        departments.map(({ name }) => String(name).trim().toLowerCase()),
    );
    const departmentChart = departments.map(({ name }) => ({
        department: name,
        count: facultyCountsByDepartment.get(name.trim().toLowerCase()) ?? 0,
    }));

    for (const { _id, count } of facultyByDepartment) {
        const name = String(_id ?? "").trim();
        const key = name.toLowerCase();

        if (name && !departmentNames.has(key)) {
            departmentChart.push({ department: name, count });
        }
    }

    return {
        totalFaculty,
        totalPrograms,
        totalPrograms2Years: programCountsByDuration.get("2 years") ?? 0,
        totalPrograms4Years: programCountsByDuration.get("4 years") ?? 0,
        totalDepartments,
        facultyByDepartment: departmentChart,
        facultyByJobTitle: facultyByJobTitle.map(({ _id, count }) => ({
            jobTitle: _id,
            count,
        })),
        programsByDuration: programsByDuration.map(({ _id, count }) => ({
            duration: _id,
            count,
        })),
    };
};

export { getDashboardData };
