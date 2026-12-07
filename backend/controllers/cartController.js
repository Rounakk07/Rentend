const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Helper to compute cart totals
const formatCartResponse = (cart) => {
  const items = cart.items || [];
  let totalMonthlyRent = 0;
  let totalSecurityDeposit = 0;

  items.forEach(item => {
    totalMonthlyRent += (item.monthlyRent || 0) * (item.quantity || 1);
    totalSecurityDeposit += (item.securityDeposit || 0) * (item.quantity || 1);
  });

  const estimatedFirstMonthPayable = totalMonthlyRent + totalSecurityDeposit;

  return {
    _id: cart._id,
    user: cart.user,
    items,
    totalMonthlyRent,
    totalSecurityDeposit,
    estimatedFirstMonthPayable,
    itemCount: items.reduce((sum, item) => sum + (item.quantity || 1), 0)
  };
};

// @desc    Get current user's cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    res.status(200).json({
      success: true,
      data: formatCartResponse(cart)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/items
// @access  Private
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, duration = 3, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    if (!product.isAvailable || product.stock < 1) {
      return res.status(400).json({ success: false, message: 'Sorry, this product is currently out of stock' });
    }

    const selectedDuration = [1, 3, 6, 12].includes(Number(duration)) ? Number(duration) : 3;
    const monthlyRent = product.durationPricing[selectedDuration] || product.monthlyRent;
    const securityDeposit = product.securityDeposit;

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Check if product with identical duration already in cart
    const existingIndex = cart.items.findIndex(
      item => item.product.toString() === productId && item.duration === selectedDuration
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        product: productId,
        duration: selectedDuration,
        monthlyRent,
        securityDeposit,
        quantity: Number(quantity)
      });
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item added to your rental cart',
      data: formatCartResponse(cart)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item duration or quantity
// @route   PUT /api/cart/items/:itemId
// @access  Private
exports.updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { duration, quantity } = req.body;

    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found in cart' });
    }

    if (quantity !== undefined) {
      const q = Number(quantity);
      if (q <= 0) {
        cart.items.pull(itemId);
      } else {
        item.quantity = q;
      }
    }

    if (duration !== undefined) {
      const d = Number(duration);
      if ([1, 3, 6, 12].includes(d)) {
        item.duration = d;
        const prod = item.product;
        if (prod && prod.durationPricing) {
          item.monthlyRent = prod.durationPricing[d] || prod.monthlyRent;
        }
      }
    }

    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Cart updated',
      data: formatCartResponse(cart)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/items/:itemId
// @access  Private
exports.removeCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    cart.items.pull(itemId);
    await cart.save();
    cart = await Cart.findById(cart._id).populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: formatCartResponse(cart)
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear all items from cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.status(200).json({
      success: true,
      message: 'Cart cleared',
      data: { items: [], totalMonthlyRent: 0, totalSecurityDeposit: 0, estimatedFirstMonthPayable: 0, itemCount: 0 }
    });
  } catch (error) {
    next(error);
  }
};
