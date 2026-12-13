const express = require('express');
const router = express.Router();
const {
  protect,
  isModeratorOrAdmin,
} = require('../middleware/authMiddleware');
const {
  getRewardsOverview,
  updateRewardSettings,
} = require('../controllers/rewardController');

// Admin-only
router.get('/', protect, isModeratorOrAdmin, getRewardsOverview);
router.put('/settings', protect, isModeratorOrAdmin, updateRewardSettings);

module.exports = router;