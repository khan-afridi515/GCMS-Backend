import { getDashboardService } from "../services/service.js";

const getDashboardController = async (req, res) => {
    try {
        const response = await getDashboardService();
        return res.status(response.status).json(response);
    } catch (error) {
        console.error("Failed to retrieve dashboard data:", error);
        return res.status(500).json({
            success: false,
            message: "An unexpected error occurred while retrieving dashboard data.",
        });
    }
};

export { getDashboardController };
