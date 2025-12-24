const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Sale = require('../models/Sale');
const verifyAdmin = require('../middleware/authMiddleware');

// Helper to build the last N month labels
function getLastNMonths(n) {
  const res = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = d.getMonth();
    const year = d.getFullYear();
    res.push({ month, year, label: d.toLocaleString('default', { month: 'short' }) + ' ' + year });
  }
  return res;
}

router.get('/data', verifyAdmin, async (req, res) => {
  try {
    const months = getLastNMonths(6);
    const startDate = new Date(months[0].year, months[0].month, 1);

    // Active users overall
    const activeUsersCount = await User.countDocuments({ isActive: true });

    // Sales aggregation for last 6 months (group by year+month)
    const salesAgg = await Sale.aggregate([
      { $match: { date: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$date' }, month: { $month: '$date' } },
          totalAmount: { $sum: '$amount' }
        }
      }
    ]);

    // Signups aggregation for last 6 months
    const signupAgg = await User.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 }
        }
      }
    ]);

    // Convert aggregation results into maps for quick lookup
    const salesMap = {};
    salesAgg.forEach(item => {
      const key = `${item._id.year}-${item._id.month}`;
      salesMap[key] = item.totalAmount;
    });

    const signupMap = {};
    signupAgg.forEach(item => {
      const key = `${item._id.year}-${item._id.month}`;
      signupMap[key] = item.count;
    });

    // Build ordered arrays for the last 6 months
    const labels = [];
    const sales = [];
    const signups = [];
    months.forEach(m => {
      const key = `${m.year}-${m.month + 1}`; // $month is 1-based
      labels.push(m.label);
      sales.push(salesMap[key] || 0);
      signups.push(signupMap[key] || 0);
    });

    // Total revenue for the period (sum of these 6 months)
    const totalRevenue = sales.reduce((a, b) => a + b, 0);

    // Calculate signups in the current month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const currentMonthSignups = await User.countDocuments({
      createdAt: { $gte: startOfMonth, $lt: startOfNextMonth }
    });

    // Compute simple month-over-month growth for sales (last vs previous)
    let salesGrowth = null;
    if (sales.length >= 2) {
      const last = sales[sales.length - 1];
      const prev = sales[sales.length - 2];
      if (prev === 0) {
        salesGrowth = last === 0 ? 0 : 100;
      } else {
        salesGrowth = ((last - prev) / prev) * 100;
      }
    }

    res.json({
      labels,
      sales,
      signups,
      activeUsers: activeUsersCount,
      totalRevenue,
      salesGrowth,
      currentMonthSignups
    });
  } catch (err) {
    console.error('Analytics Error:', err);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});

module.exports = router;