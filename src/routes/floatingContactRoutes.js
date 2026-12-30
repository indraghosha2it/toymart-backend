const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getFloatingContactSettings,
  updateFloatingContactSettings
} = require('../controllers/floatingContactController');

// Public - get settings
router.get('/settings', getFloatingContactSettings);

// Private - update settings
router.put('/settings', protect, isModeratorOrAdmin, updateFloatingContactSettings);

module.exports = router;