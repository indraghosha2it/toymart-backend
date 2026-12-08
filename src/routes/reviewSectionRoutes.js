const express = require('express');
const router = express.Router();

const {
  protect,
  isModeratorOrAdmin
} = require('../middleware/authMiddleware');

const {
  getPublicReviews,
  getAdminReviews,
  createReview,
  updateReview,
  deleteReview,
  toggleReviewStatus,
  reorderReviews,
  updateSectionSettings
} = require('../controllers/reviewSectionController');

// ============================================================
// PUBLIC
// ============================================================
router.get('/', getPublicReviews);

// ============================================================
// ADMIN — protected
// ============================================================
router.get('/admin', protect, isModeratorOrAdmin, getAdminReviews);
router.post('/admin', protect, isModeratorOrAdmin, createReview);
router.put('/admin/reorder', protect, isModeratorOrAdmin, reorderReviews);
router.put('/admin/section', protect, isModeratorOrAdmin, updateSectionSettings);
router.put('/admin/:id', protect, isModeratorOrAdmin, updateReview);
router.delete('/admin/:id', protect, isModeratorOrAdmin, deleteReview);
router.patch('/admin/:id/toggle', protect, isModeratorOrAdmin, toggleReviewStatus);

module.exports = router;