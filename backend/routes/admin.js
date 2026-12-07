const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getCustomers,
  updateCustomer
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.use(protect);
router.use(admin);

router.get('/dashboard-stats', getDashboardStats);
router.get('/customers', getCustomers);
router.put('/customers/:id', updateCustomer);

module.exports = router;
