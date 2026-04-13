import Bus from "../models/Bus.js";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import Company from "../models/Company.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalBuses = await Bus.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalCompanies = await Company.countDocuments();

    res.json({
      totalBuses,
      totalBookings,
      totalUsers,
      totalCompanies,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching dashboard data",
      error: error.message,
    });
  }
};