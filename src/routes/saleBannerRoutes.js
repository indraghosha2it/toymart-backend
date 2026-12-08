const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getPublicSaleBanners,
  getAdminSaleBanners,
  createSaleBanner,
  updateSaleBanner,
  deleteSaleBanner,
  toggleSaleBannerStatus,
  reorderSaleBanners
} = require('../controllers/saleBannerController');

// ============================================================
// PUBLIC
// ============================================================
// @route   GET /api/sale-banners
// @access  Public
router.get('/', getPublicSaleBanners);

// ============================================================
// ADMIN (Protected)
// ============================================================
// @route   GET /api/sale-banners/admin
router.get('/admin', protect, isModeratorOrAdmin, getAdminSaleBanners);

// @route   POST /api/sale-banners/admin
router.post('/admin', protect, isModeratorOrAdmin, createSaleBanner);

// ⚠️ Static routes MUST come before dynamic `:id` routes
// @route   PUT /api/sale-banners/admin/reorder
router.put('/admin/reorder', protect, isModeratorOrAdmin, reorderSaleBanners);

// @route   PUT /api/sale-banners/admin/:id
router.put('/admin/:id', protect, isModeratorOrAdmin, updateSaleBanner);

// @route   DELETE /api/sale-banners/admin/:id
router.delete('/admin/:id', protect, isModeratorOrAdmin, deleteSaleBanner);

// @route   PATCH /api/sale-banners/admin/:id/toggle
router.patch('/admin/:id/toggle', protect, isModeratorOrAdmin, toggleSaleBannerStatus);

module.exports = router;