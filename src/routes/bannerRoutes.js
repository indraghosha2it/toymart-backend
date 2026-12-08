
// const express = require('express');
// const router = express.Router();
// const {
//   protect,
//   isModeratorOrAdmin
// } = require('../middleware/authMiddleware');
// const {
//   getBannerForHomepage,
//   getAdminBanner,
//   updateBanner,
//   resetBanner,
//   getBannerStats
// } = require('../controllers/bannerController');

// // ============================================================
// // PUBLIC
// // ============================================================
// router.get('/homepage', getBannerForHomepage);

// // ============================================================
// // PROTECTED — ADMIN
// // ============================================================
// router.use(protect);

// router.get('/admin', isModeratorOrAdmin, getAdminBanner);
// router.put('/admin', isModeratorOrAdmin, updateBanner);
// router.post('/admin/reset', isModeratorOrAdmin, resetBanner);
// router.get('/admin/stats', isModeratorOrAdmin, getBannerStats);

// module.exports = router;



const express = require('express');
const router = express.Router();
const {
  protect,
  isModeratorOrAdmin
} = require('../middleware/authMiddleware');
const {
  getBannerForHomepage,
  getAdminBanner,
  updateBanner,
  resetBanner,
  getBannerStats
} = require('../controllers/bannerController');

// ============================================================
// PUBLIC
// ============================================================
router.get('/homepage', getBannerForHomepage);

// ============================================================
// PROTECTED — ADMIN
// ============================================================
router.use(protect);

router.get('/admin', isModeratorOrAdmin, getAdminBanner);
router.put('/admin', isModeratorOrAdmin, updateBanner);
router.post('/admin/reset', isModeratorOrAdmin, resetBanner);
router.get('/admin/stats', isModeratorOrAdmin, getBannerStats);

module.exports = router;