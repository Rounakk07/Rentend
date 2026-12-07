const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Rental = require('../models/Rental');

// @desc    Checkout / Place an order
// @route   POST /api/orders
// @access  Private
exports.createOrder = async (req, res, next) => {
  try {
    const {
      shippingAddress,
      paymentMethod = 'pay_on_delivery',
      notes
    } = req.body;

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.streetAddress || !shippingAddress.city || !shippingAddress.postalCode) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full shipping details (Name, Phone, Street, City, and PIN code)'
      });
    }

    // Fetch user cart
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Your cart is empty. Please add items before checking out.'
      });
    }

    // Verify stock and construct order items
    let totalMonthlyRent = 0;
    let totalSecurityDeposit = 0;
    const orderItems = [];

    for (const item of cart.items) {
      const prod = item.product;
      if (!prod) {
        return res.status(400).json({ success: false, message: 'A product in your cart is no longer available.' });
      }

      if (!prod.isAvailable || prod.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Item "${prod.name}" has insufficient stock or is unavailable.`
        });
      }

      const rent = item.monthlyRent;
      const deposit = item.securityDeposit;
      const qty = item.quantity || 1;

      totalMonthlyRent += rent * qty;
      totalSecurityDeposit += deposit * qty;

      orderItems.push({
        product: prod._id,
        productName: prod.name,
        productImage: prod.images && prod.images.length ? prod.images[0] : '',
        monthlyRent: rent,
        securityDeposit: deposit,
        duration: item.duration,
        quantity: qty
      });
    }

    const totalPayableAmount = totalMonthlyRent + totalSecurityDeposit;

    // Generate readable order number: RE-YYYY-RANDOM
    const orderNumber = `RE-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    const deliveryDate = shippingAddress.deliveryDate
      ? new Date(shippingAddress.deliveryDate)
      : new Date(Date.now() + 2 * 86400000); // 2 days from now

    // Determine payment status
    const paymentStatus = paymentMethod === 'pay_on_delivery' ? 'pending' : 'paid';

    const order = await Order.create({
      orderNumber,
      user: req.user.id,
      items: orderItems,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone,
        streetAddress: shippingAddress.streetAddress,
        city: shippingAddress.city,
        state: shippingAddress.state || 'Karnataka',
        postalCode: shippingAddress.postalCode,
        deliveryDate
      },
      totalMonthlyRent,
      totalSecurityDeposit,
      totalPayableAmount,
      paymentMethod,
      paymentStatus,
      orderStatus: 'confirmed',
      notes: notes || ''
    });

    // Create Active Rentals for each item in the order
    const createdRentals = [];
    for (const item of orderItems) {
      for (let i = 0; i < item.quantity; i++) {
        const startDate = deliveryDate;
        const endDate = new Date(startDate);
        endDate.setMonth(endDate.getMonth() + item.duration);

        const nextBillingDate = new Date(startDate);
        nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);

        const rental = await Rental.create({
          order: order._id,
          user: req.user.id,
          product: item.product,
          productName: item.productName,
          productImage: item.productImage,
          duration: item.duration,
          monthlyRent: item.monthlyRent,
          securityDeposit: item.securityDeposit,
          startDate,
          endDate,
          status: 'active',
          nextBillingDate
        });
        createdRentals.push(rental);

        // Decrement product stock
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -1 }
        });
      }
    }

    // Clear user cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: 'Rental order placed successfully!',
      order,
      rentals: createdRentals
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/my-orders
// @access  Private
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate('items.product', 'name slug images category');

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order by id
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.product');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Ensure user owns order or is admin
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (admin)
// @route   GET /api/orders
// @access  Private/Admin
exports.getAllOrders = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status) {
      filter.orderStatus = status;
    }

    if (search) {
      filter.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
        { 'shippingAddress.fullName': { $regex: search, $options: 'i' } },
        { 'shippingAddress.phone': { $regex: search, $options: 'i' } }
      ];
    }

    const orders = await Order.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to ${order.orderStatus}`,
      data: order
    });
  } catch (error) {
    next(error);
  }
};
