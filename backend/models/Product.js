const mongoose = require('mongoose');

const specificationSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  type: {
    type: String,
    enum: ['furniture', 'appliances'],
    required: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  specifications: [specificationSchema],
  monthlyRent: {
    type: Number,
    required: [true, 'Monthly rent is required'],
    min: 0
  },
  securityDeposit: {
    type: Number,
    required: [true, 'Security deposit is required'],
    min: 0
  },
  // Dynamic duration discounts/rates for 1, 3, 6, 12 months
  durationPricing: {
    1: { type: Number, required: true },
    3: { type: Number, required: true },
    6: { type: Number, required: true },
    12: { type: Number, required: true }
  },
  images: [{
    type: String,
    required: true
  }],
  stock: {
    type: Number,
    default: 10,
    min: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 4.8
  },
  reviewCount: {
    type: Number,
    default: 18
  },
  deliveryDays: {
    type: String,
    default: '2 - 3 Days'
  },
  featured: {
    type: Boolean,
    default: false
  },
  condition: {
    type: String,
    enum: ['Brand New', 'Mint Condition', 'Excellent'],
    default: 'Mint Condition'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
