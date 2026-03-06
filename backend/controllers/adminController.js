import Case from "../models/Case.js";
import User from "../models/User.js";
import Request from "../models/Request.js";

export const getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCases = await Case.countDocuments();
    const criticalCases = await Case.countDocuments({
      priorityLevel: "critical"
    });

    const departmentStats = await Case.aggregate([
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 }
        }
      }
    ]);

    const dailyCases = await Case.aggregate([
      {
        $group: {
          _id: { $dayOfMonth: "$createdAt" },
          cases: { $sum: 1 }
        }
      }
    ]);

    // Additional analytics for requests
    const totalRequests = await Request.countDocuments();
    const completedRequests = await Request.countDocuments({ status: "Completed" });

    res.json({
      totalUsers,
      totalCases,
      criticalCases,
      departmentStats,
      dailyCases,
      totalRequests,
      completedRequests
    });

  } catch (err) {
    res.status(500).json(err.message);
  }
};