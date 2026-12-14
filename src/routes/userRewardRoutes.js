const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getMyRewards, getRewardCheckoutSettings } = require('../controllers/userRewardController');

router.get('/rewards/checkout-settings', getRewardCheckoutSettings);
router.get('/rewards', protect, getMyRewards);

module.exports = router;
