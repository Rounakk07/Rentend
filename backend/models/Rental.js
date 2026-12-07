const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  productName: { type: String, required: true },
  productImage: { type: String, required: true },
  duration: {
    type: Number,
    required: true
  },
  monthlyRent: {
    type: Number,
    required: true
  },
  securityDeposit: {
    type: Number,
    required: true
  },
  startDate: {
    type: Date,
    default: Date.now
  },
  endDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'extension_requested', 'return_requested', 'returned', 'cancelled'],
    default: 'active'
  },
  nextBillingDate: {
    type: Date
  },
  extensionRequest: {
    requestedMonths: { type: Number },
    reason: { type: String },
    status: {
      type: String,
      enum: ['none', 'pending', 'approved', 'rejected'],
      default: 'none'
    },
    requestedAt: { type: Date }
  },
  returnRequest: {
    requestedPickupDate: { type: Date },
    reason: { type: String },
    status: {
      type: String,
      enum: ['none', 'pending', 'approved', 'completed'],
      default: 'none'
    },
    depositRefundStatus: {
      type: String,
      enum: ['pending', 'processed', 'forfeited'],
      default: 'pending'
    },
    depositRefundAmount: { type: Number },
    requestedAt: { type: Date }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Rental', rentalSchema);
