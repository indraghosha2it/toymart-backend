const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getPublicSection,
  saveSection,
  getPublicVideoReviewPage,
  getPublicReviews,
  getAdminReviews,
  createReview,
  updateReview,
  deleteReview,
  toggleReviewStatus,
  reorderReviews
} = require('../controllers/videoReviewController');

// ============================================================
// PUBLIC
// ============================================================
router.get('/section', getPublicSection);
router.get('/page', getPublicVideoReviewPage); // combined: section + reviews
router.get('/', getPublicReviews);

// ============================================================
// ADMIN — SECTION
// ============================================================
router.put('/admin/section', protect, isModeratorOrAdmin, saveSection);

// ============================================================
// ADMIN — REVIEWS  (specific routes BEFORE /admin/:id)
// ============================================================
router.get('/admin', protect, isModeratorOrAdmin, getAdminReviews);
router.post('/admin', protect, isModeratorOrAdmin, createReview);
router.put('/admin/reorder', protect, isModeratorOrAdmin, reorderReviews);
router.put('/admin/:id', protect, isModeratorOrAdmin, updateReview);
router.delete('/admin/:id', protect, isModeratorOrAdmin, deleteReview);
router.patch('/admin/:id/toggle', protect, isModeratorOrAdmin, toggleReviewStatus);

module.exports = router;