import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import foodModel from "../models/foodModel.js";

// GET /api/admin/stats  (admin only)
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await userModel.countDocuments({ role: "customer" });
    const totalFoodItems = await foodModel.countDocuments({});
    const paidOrders = await orderModel.find({ payment: true });

    const totalRevenue = paidOrders.reduce((sum, o) => sum + o.amount, 0);
    const totalOrders = await orderModel.countDocuments({});

    const statusCounts = await orderModel.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const recentOrders = await orderModel.find({}).sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalFoodItems,
        totalOrders,
        totalRevenue,
        statusCounts,
        recentOrders,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching dashboard stats" });
  }
};

// GET /api/admin/users  (admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find({ role: "customer" }).select("-password").sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching users" });
  }
};

export { getDashboardStats, getAllUsers };
