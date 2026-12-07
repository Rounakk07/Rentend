const express = require('express');
const router = express.Router();
const {
  getMyRentals,
  getRentalById,
  requestExtension,
  requestReturn,
  getAllRentals,
  handleExtensionApproval,
  processReturn
} = require('../controllers/rentalController');
const { protect, admin } = require('../middleware/auth');

router.get('/my-rentals', protect, getMyRentals);
router.get('/:id', protect, getRentalById);
router.post('/:id/extend', protect, requestExtension);
router.post('/:id/return', protect, requestReturn);

// Admin routes
router.get('/', protect, admin, getAllRentals);
router.put('/:id/extension-approval', protect, admin, handleExtensionApproval);
router.put('/:id/process-return', protect, admin, processReturn);

module.exports = router;
