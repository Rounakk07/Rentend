const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get all products with query filtering, search, sorting
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res, next) => {
  try {
    const {
      type,
      category,
      search,
      minPrice,
      maxPrice,
      sort,
      featured,
      isAvailable
    } = req.query;

    const filter = {};

    if (type) {
      filter.type = type;
    }

    if (category) {
      // Support slug or ObjectId
      if (category.match(/^[0-9a-fA-F]{24}$/)) {
        filter.category = category;
      } else {
        const cat = await Category.findOne({ slug: category.toLowerCase() });
        if (cat) {
          filter.category = cat._id;
        }
      }
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (featured !== undefined) {
      filter.featured = featured === 'true';
    }

    if (isAvailable !== undefined) {
      filter.isAvailable = isAvailable === 'true';
    }

    if (minPrice || maxPrice) {
      filter.monthlyRent = {};
      if (minPrice) filter.monthlyRent.$gte = Number(minPrice);
      if (maxPrice) filter.monthlyRent.$lte = Number(maxPrice);
    }

    let query = Product.find(filter).populate('category', 'name slug type icon');

    // Sorting
    if (sort === 'price_asc') {
      query = query.sort({ monthlyRent: 1 });
    } else if (sort === 'price_desc') {
      query = query.sort({ monthlyRent: -1 });
    } else if (sort === 'rating') {
      query = query.sort({ rating: -1 });
    } else if (sort === 'newest') {
      query = query.sort({ createdAt: -1 });
    } else {
      query = query.sort({ featured: -1, createdAt: -1 });
    }

    const products = await query;

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by id or slug with related products
// @route   GET /api/products/:idOrSlug
// @access  Public
exports.getProduct = async (req, res, next) => {
  try {
    const { idOrSlug } = req.params;
    let product;

    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(idOrSlug).populate('category', 'name slug type icon');
    } else {
      product = await Product.findOne({ slug: idOrSlug.toLowerCase() }).populate('category', 'name slug type icon');
    }

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Fetch up to 4 related products from the same category or type
    const related = await Product.find({
      _id: { $ne: product._id },
      $or: [
        { category: product.category?._id },
        { type: product.type }
      ]
    })
      .limit(4)
      .populate('category', 'name slug type icon');

    res.status(200).json({
      success: true,
      data: product,
      related
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = async (req, res, next) => {
  try {
    const {
      name,
      category,
      type,
      description,
      specifications,
      monthlyRent,
      securityDeposit,
      durationPricing,
      images,
      stock,
      deliveryDays,
      featured,
      condition
    } = req.body;

    const baseRent = Number(monthlyRent);
    const rent1 = durationPricing?.['1'] || Math.round(baseRent * 1.2);
    const rent3 = durationPricing?.['3'] || baseRent;
    const rent6 = durationPricing?.['6'] || Math.round(baseRent * 0.9);
    const rent12 = durationPricing?.['12'] || Math.round(baseRent * 0.8);

    const slug = req.body.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') + '-' + Math.floor(100 + Math.random() * 900);

    const product = await Product.create({
      name,
      slug,
      category,
      type,
      description,
      specifications: specifications || [],
      monthlyRent: baseRent,
      securityDeposit: Number(securityDeposit) || Math.round(baseRent * 1.5),
      durationPricing: {
        1: rent1,
        3: rent3,
        6: rent6,
        12: rent12
      },
      images: images && images.length ? images : ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80'],
      stock: stock !== undefined ? Number(stock) : 10,
      deliveryDays: deliveryDays || '2 - 3 Days',
      featured: featured || false,
      condition: condition || 'Mint Condition'
    });

    const populated = await Product.findById(product._id).populate('category', 'name slug type icon');
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('category', 'name slug type icon');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    await product.deleteOne();
    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    next(error);
  }
};
