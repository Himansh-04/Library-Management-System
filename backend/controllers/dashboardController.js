import Member from "../models/Member.js";
import Payment from "../models/Payment.js";

// DASHBOARD ANALYTICS
export const getDashboardStats = async (req, res) => {
  try {
    // 1) TOTAL MEMBERS
    const totalMembers = await Member.countDocuments();

    // 2) ACTIVE MEMBERS (expiryDate >= today)
    const activeMembers = await Member.countDocuments({
      expiryDate: { $gte: new Date() }
    });

    // 3) EXPIRED MEMBERS
    const expiredMembers = await Member.countDocuments({
      expiryDate: { $lt: new Date() }
    });

    // 4) FEES COLLECTED THIS MONTH
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const feesThisMonth = await Payment.aggregate([
      {
        $match: {
          date: { $gte: startOfMonth }
        }
      },
      {
        $group: { _id: null, total: { $sum: "$amount" } }
      }
    ]);

    const monthlyFees = feesThisMonth.length > 0 ? feesThisMonth[0].total : 0;

    // 5) UPCOMING RENEWALS (NEXT 7 DAYS)
    const next7Days = new Date();
    next7Days.setDate(next7Days.getDate() + 7);

    const upcomingRenewals = await Member.find({
      expiryDate: { $gte: new Date(), $lte: next7Days }
    }).select("name phone expiryDate");

    // 6) MONTHLY REVENUE CHART (LAST 12 MONTHS)
    const yearlyRevenue = await Payment.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" }
          },
          total: { $sum: "$amount" }
        }
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 }
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalMembers,
        activeMembers,
        expiredMembers,
        monthlyFees,
        upcomingRenewals,
        yearlyRevenue
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
