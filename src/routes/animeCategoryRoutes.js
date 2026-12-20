// // const express = require('express');
// // const router = express.Router();
// // const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// // const { uploadAnimeCategory } = require('../config/cloudinary');
// // const {
// //   getAnimeCategories,
// //   createAnimeCategory
// // } = require('../controllers/animeCategoryController');

// // router.get('/', protect, getAnimeCategories);
// // router.post('/', protect, isModeratorOrAdmin, uploadAnimeCategory.single('image'), createAnimeCategory);

// // module.exports = router;
// const express = require('express');
// const router = express.Router();
// const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// const { uploadAnimeCategory } = require('../config/cloudinary');
// const {
//   getAnimeCategories,
//   createAnimeCategory
// } = require('../controllers/animeCategoryController');

// // Public — anyone can read the anime category list
// router.get('/', getAnimeCategories);

// // Admin only — create
// router.post(
//   '/',
//   protect,
//   isModeratorOrAdmin,
//   uploadAnimeCategory.single('image'),
//   createAnimeCategory
// );

// module.exports = router;



const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const { uploadAnimeCategory } = require('../config/cloudinary');
const {
  getAnimeCategories,
  createAnimeCategory,
  updateAnimeCategory,
  deleteAnimeCategory,
  toggleAnimeCategoryStatus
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

// Admin only — update (multipart because image may be replaced)
router.put(
  '/:id',
  protect,
  isModeratorOrAdmin,
  uploadAnimeCategory.single('image'),
  updateAnimeCategory
);

// Admin only — delete
router.delete(
  '/:id',
  protect,
  isModeratorOrAdmin,
  deleteAnimeCategory
);

// Admin only — toggle active status
router.put(
  '/:id/toggle',
  protect,
  isModeratorOrAdmin,
  toggleAnimeCategoryStatus
);

module.exports = router;