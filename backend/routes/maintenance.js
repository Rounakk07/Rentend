const express = require('express');
const router = express.Router();
const {
  createMaintenanceRequest,
  getMyMaintenanceRequests,
  getAllMaintenanceRequests,
  updateMaintenanceStatus
} = require('../controllers/maintenanceController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, createMaintenanceRequest);
router.get('/my-requests', protect, getMyMaintenanceRequests);

// Admin routes
router.get('/', protect, admin, getAllMaintenanceRequests);
router.put('/:id', protect, admin, updateMaintenanceStatus);

module.exports = router;
