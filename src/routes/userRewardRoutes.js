const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getMyRewards } = require('../controllers/userRewardController');

router.get('/rewards', protect, getMyRewards);

module.exports = router;