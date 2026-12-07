const MaintenanceRequest = require('../models/MaintenanceRequest');
const Rental = require('../models/Rental');

// @desc    Create maintenance complaint/service ticket
// @route   POST /api/maintenance
// @access  Private
exports.createMaintenanceRequest = async (req, res, next) => {
  try {
    const { rentalId, issueType, description, urgency, preferredSlot } = req.body;

    if (!rentalId || !description) {
      return res.status(400).json({
        success: false,
        message: 'Rental ID and issue description are required'
      });
    }

    const rental = await Rental.findById(rentalId);
    if (!rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    if (rental.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized for this rental item' });
    }

    const ticket = await MaintenanceRequest.create({
      rental: rental._id,
      user: req.user.id,
      product: rental.product,
      issueType: issueType || 'repair',
      description,
      urgency: urgency || 'medium',
      preferredSlot: preferredSlot || 'Anytime between 10 AM - 6 PM',
      status: 'open'
    });

    const populated = await MaintenanceRequest.findById(ticket._id)
      .populate('product', 'name images')
      .populate('rental', 'productName duration startDate');

    res.status(201).json({
      success: true,
      message: 'Support ticket registered. A certified technician will visit your location free of charge.',
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get customer's maintenance requests
// @route   GET /api/maintenance/my-requests
// @access  Private
exports.getMyMaintenanceRequests = async (req, res, next) => {
  try {
    const requests = await MaintenanceRequest.find({ user: req.user.id })
      .populate('product', 'name images category')
      .populate('rental', 'productName duration')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all maintenance requests (Admin)
// @route   GET /api/maintenance
// @access  Private/Admin
exports.getAllMaintenanceRequests = async (req, res, next) => {
  try {
    const { status, urgency } = req.query;
    const filter = {};

    if (status && status !== 'all') filter.status = status;
    if (urgency && urgency !== 'all') filter.urgency = urgency;

    const requests = await MaintenanceRequest.find(filter)
      .populate('user', 'name email phone')
      .populate('product', 'name images')
      .populate('rental', 'productName duration')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update maintenance request status & notes (Admin)
// @route   PUT /api/maintenance/:id
// @access  Private/Admin
exports.updateMaintenanceStatus = async (req, res, next) => {
  try {
    const { status, resolutionNotes } = req.body;

    const ticket = await MaintenanceRequest.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Maintenance ticket not found' });
    }

    if (status) ticket.status = status;
    if (resolutionNotes) ticket.resolutionNotes = resolutionNotes;
    if (status === 'resolved' || status === 'closed') {
      ticket.resolvedAt = new Date();
    }

    await ticket.save();

    res.status(200).json({
      success: true,
      message: `Support ticket updated to ${ticket.status}`,
      data: ticket
    });
  } catch (error) {
    next(error);
  }
};
