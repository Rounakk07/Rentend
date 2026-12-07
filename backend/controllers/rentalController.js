const Rental = require('../models/Rental');
const Product = require('../models/Product');

// @desc    Get logged in user's rentals
// @route   GET /api/rentals/my-rentals
// @access  Private
exports.getMyRentals = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = { user: req.user.id };

    if (status && status !== 'all') {
      filter.status = status;
    }

    const rentals = await Rental.find(filter)
      .populate('product')
      .populate('order', 'orderNumber shippingAddress createdAt')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single rental details
// @route   GET /api/rentals/:id
// @access  Private
exports.getRentalById = async (req, res, next) => {
  try {
    const rental = await Rental.findById(req.params.id)
      .populate('product')
      .populate('user', 'name email phone')
      .populate('order');

    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    if (rental.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({
      success: true,
      data: rental
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Customer requests rental tenure extension
// @route   POST /api/rentals/:id/extend
// @access  Private
exports.requestExtension = async (req, res, next) => {
  try {
    const { requestedMonths, reason } = req.body;

    if (!requestedMonths || ![1, 3, 6, 12].includes(Number(requestedMonths))) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid extension duration (1, 3, 6, or 12 months)'
      });
    }

    const rental = await Rental.findById(req.params.id);
    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    if (rental.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this rental' });
    }

    if (rental.status === 'returned' || rental.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: `Cannot extend a rental with status "${rental.status}"`
      });
    }

    rental.status = 'extension_requested';
    rental.extensionRequest = {
      requestedMonths: Number(requestedMonths),
      reason: reason || 'Customer requested tenure extension',
      status: 'pending',
      requestedAt: new Date()
    };

    await rental.save();

    res.status(200).json({
      success: true,
      message: `Tenure extension request for ${requestedMonths} additional month(s) submitted for admin approval!`,
      data: rental
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Customer requests product return & pickup
// @route   POST /api/rentals/:id/return
// @access  Private
exports.requestReturn = async (req, res, next) => {
  try {
    const { requestedPickupDate, reason } = req.body;

    const rental = await Rental.findById(req.params.id);
    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    if (rental.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to modify this rental' });
    }

    if (rental.status === 'returned' || rental.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: `Rental has already ended or been returned.`
      });
    }

    rental.status = 'return_requested';
    rental.returnRequest = {
      requestedPickupDate: requestedPickupDate ? new Date(requestedPickupDate) : new Date(Date.now() + 3 * 86400000),
      reason: reason || 'Tenure completed or moving out',
      status: 'pending',
      depositRefundStatus: 'pending',
      depositRefundAmount: rental.securityDeposit,
      requestedAt: new Date()
    };

    await rental.save();

    res.status(200).json({
      success: true,
      message: 'Return and pickup request submitted successfully. Our team will verify and initiate security deposit refund upon inspection.',
      data: rental
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all rentals (Admin)
// @route   GET /api/rentals
// @access  Private/Admin
exports.getAllRentals = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    const rentals = await Rental.find(filter)
      .populate('user', 'name email phone')
      .populate('product', 'name slug images category')
      .populate('order', 'orderNumber')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rentals.length,
      data: rentals
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin approve or reject extension request
// @route   PUT /api/rentals/:id/extension-approval
// @access  Private/Admin
exports.handleExtensionApproval = async (req, res, next) => {
  try {
    const { decision } = req.body; // 'approved' | 'rejected'

    const rental = await Rental.findById(req.params.id);
    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    if (decision === 'approved') {
      const addedMonths = rental.extensionRequest?.requestedMonths || 3;
      const currentEnd = new Date(rental.endDate);
      currentEnd.setMonth(currentEnd.getMonth() + addedMonths);

      rental.endDate = currentEnd;
      rental.duration += addedMonths;
      rental.status = 'active';
      rental.extensionRequest.status = 'approved';
    } else {
      rental.status = 'active';
      rental.extensionRequest.status = 'rejected';
    }

    await rental.save();

    res.status(200).json({
      success: true,
      message: `Extension request ${decision} successfully`,
      data: rental
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Admin process return & refund deposit
// @route   PUT /api/rentals/:id/process-return
// @access  Private/Admin
exports.processReturn = async (req, res, next) => {
  try {
    const { depositRefundAmount, refundStatus = 'processed' } = req.body;

    const rental = await Rental.findById(req.params.id);
    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    rental.status = 'returned';
    rental.returnRequest.status = 'completed';
    rental.returnRequest.depositRefundStatus = refundStatus;
    rental.returnRequest.depositRefundAmount = depositRefundAmount !== undefined ? Number(depositRefundAmount) : rental.securityDeposit;

    await rental.save();

    // Increment product stock back
    if (rental.product) {
      await Product.findByIdAndUpdate(rental.product, { $inc: { stock: 1 } });
    }

    res.status(200).json({
      success: true,
      message: `Rental marked returned and security deposit refund of ₹${rental.returnRequest.depositRefundAmount} marked ${refundStatus}!`,
      data: rental
    });
  } catch (error) {
    next(error);
  }
};
