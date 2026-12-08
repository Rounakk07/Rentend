const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const errorHandler = require('./middleware/error');
const Product = require('./models/Product');
const seedDatabase = require('./utils/seed');

dotenv.config();

const app = express();

// Middlewares
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim())
  : [];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/rentals', require('./routes/rentals'));
app.use('/api/maintenance', require('./routes/maintenance'));
app.use('/api/admin', require('./routes/admin'));

// Root / healthcheck
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'RentEase Backend API',
    author: 'Rounak Kumari',
    health: '/api/health'
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RentEase Backend API is healthy and operational!',
    service: 'RentEase Rental Platform',
    timestamp: new Date().toISOString()
  });
});

// Central Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5001;

let serverInstance = null;

const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed if database is empty so it works out of the box immediately!
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('No products detected in database. Initializing automatic seed data...');
      await seedDatabase(false);
    } else {
      console.log(`Database already populated with ${productCount} products.`);
    }

    return new Promise((resolve) => {
      serverInstance = app.listen(PORT, '0.0.0.0', () => {
        console.log(`=======================================================`);
        console.log(`RentEase Backend Server running on port ${PORT}`);
        console.log(`API Health: /api/health`);
        console.log(`=======================================================`);
        resolve(serverInstance);
      });
    });
  } catch (error) {
    console.error('Server failed to start:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
