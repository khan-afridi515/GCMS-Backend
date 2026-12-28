import { getDashboardData } from "../repository/repository.js";

const getDashboardService = async () => {
    const data = await getDashboardData();

    return {
        success: true,
        status: 200,
        message: "Dashboard data retrieved successfully.",
        data,
    };
};

export { getDashboardService };
