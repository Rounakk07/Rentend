const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  productName: { type: String, required: true },
  productImage: { type: String, required: true },
  monthlyRent: { type: Number, required: true },
  securityDeposit: { type: Number, required: true },
  duration: { type: Number, required: true }, // months
  quantity: { type: Number, default: 1 }
}, { _id: true });

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  shippingAddress: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    streetAddress: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    deliveryDate: { type: Date, required: true }
  },
  totalMonthlyRent: {
    type: Number,
    required: true
  },
  totalSecurityDeposit: {
    type: Number,
    required: true
  },
  totalPayableAmount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['pay_on_delivery', 'online_card_test', 'online_upi_test'],
    default: 'pay_on_delivery'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  },
  orderStatus: {
    type: String,
    enum: ['placed', 'confirmed', 'dispatched', 'delivered', 'cancelled'],
    default: 'placed'
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
