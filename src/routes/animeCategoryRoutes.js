// const express = require('express');
// const router = express.Router();
// const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// const { uploadAnimeCategory } = require('../config/cloudinary');
// const {
//   getAnimeCategories,
//   createAnimeCategory
// } = require('../controllers/animeCategoryController');

// router.get('/', protect, getAnimeCategories);
// router.post('/', protect, isModeratorOrAdmin, uploadAnimeCategory.single('image'), createAnimeCategory);

// module.exports = router;
const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const { uploadAnimeCategory } = require('../config/cloudinary');
const {
  getAnimeCategories,
  createAnimeCategory
} = require('../controllers/animeCategoryController');

// Public — anyone can read the anime category list
router.get('/', getAnimeCategories);

// Admin only — create
router.post(
  '/',
  protect,
  isModeratorOrAdmin,
  uploadAnimeCategory.single('image'),
  createAnimeCategory
);

module.exports = router;