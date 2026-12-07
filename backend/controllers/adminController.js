const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Rental = require('../models/Rental');
const Category = require('../models/Category');
const MaintenanceRequest = require('../models/MaintenanceRequest');

// @desc    Get aggregate dashboard metrics & analytics
// @route   GET /api/admin/dashboard-stats
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const activeRentals = await Rental.countDocuments({
      status: { $in: ['active', 'extension_requested', 'return_requested'] }
    });
    const openMaintenance = await MaintenanceRequest.countDocuments({
      status: { $in: ['open', 'in_progress'] }
    });

    // Calculate MRR (Monthly Recurring Revenue from all active rentals)
    const activeRentalsData = await Rental.find({
      status: { $in: ['active', 'extension_requested'] }
    }).select('monthlyRent securityDeposit');

    const monthlyRevenue = activeRentalsData.reduce((sum, r) => sum + (r.monthlyRent || 0), 0);
    const totalSecurityDepositsHeld = activeRentalsData.reduce((sum, r) => sum + (r.securityDeposit || 0), 0);

    // Total gross order transactions
    const allOrders = await Order.find().select('totalPayableAmount orderStatus');
    const totalLifetimeTransactions = allOrders.reduce((sum, o) => sum + (o.totalPayableAmount || 0), 0);

    // Recent 5 orders
    const recentOrders = await Order.find()
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(5);

    // Recent 5 rentals
    const recentRentals = await Rental.find()
      .populate('user', 'name email')
      .populate('product', 'name images')
      .sort({ createdAt: -1 })
      .limit(5);

    // Category breakdown
    const categories = await Category.find().select('name slug type');
    const categoryStats = await Promise.all(
      categories.map(async (cat) => {
        const prodCount = await Product.countDocuments({ category: cat._id });
        const rentalCount = await Rental.countDocuments({
          status: { $in: ['active', 'extension_requested'] },
          product: { $in: await Product.find({ category: cat._id }).distinct('_id') }
        });
        return {
          id: cat._id,
          name: cat.name,
          slug: cat.slug,
          type: cat.type,
          productsCount: prodCount,
          activeRentalsCount: rentalCount
        };
      })
    );

    // 6-month demo revenue trend curve
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
    const revenueTrends = months.map((m, idx) => {
      const base = monthlyRevenue || 8500;
      const factor = 0.55 + (idx * 0.09);
      return {
        month: m,
        revenue: Math.round(base * factor),
        rentals: Math.round(activeRentals * factor) + 1
      };
    });

    res.status(200).json({
      success: true,
      data: {
        totalCustomers,
        totalProducts,
        totalOrders,
        activeRentals,
        openMaintenance,
        monthlyRevenue,
        totalSecurityDepositsHeld,
        totalLifetimeTransactions,
        recentOrders,
        recentRentals,
        categoryStats,
        revenueTrends
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered customers with their active rentals count
// @route   GET /api/admin/customers
// @access  Private/Admin
exports.getCustomers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = { role: 'customer' };

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const customers = await User.find(filter).sort({ createdAt: -1 }).lean();

    const customersWithStats = await Promise.all(
      customers.map(async (cust) => {
        const orderCount = await Order.countDocuments({ user: cust._id });
        const activeRentalCount = await Rental.countDocuments({
          user: cust._id,
          status: { $in: ['active', 'extension_requested'] }
        });
        return {
          ...cust,
          orderCount,
          activeRentalCount
        };
      })
    );

    res.status(200).json({
      success: true,
      count: customersWithStats.length,
      data: customersWithStats
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update customer details (Admin)
// @route   PUT /api/admin/customers/:id
// @access  Private/Admin
exports.updateCustomer = async (req, res, next) => {
  try {
    const { name, phone, role } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (role && ['customer', 'admin'].includes(role)) user.role = role;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};
