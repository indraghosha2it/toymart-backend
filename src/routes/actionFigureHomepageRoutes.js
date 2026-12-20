// const express = require('express');
// const router = express.Router();
// const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// const {
//   getPublicHomepage,
//   getAdminHomepage,
//   updateHomepage,
// } = require('../controllers/actionFigureHomepageController');

// // PUBLIC
// router.get('/', getPublicHomepage);

// // ADMIN
// router.get('/admin', protect, isModeratorOrAdmin, getAdminHomepage);
// router.put('/admin', protect, isModeratorOrAdmin, updateHomepage);

// module.exports = router;



const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getPublicHomepage,
  getAdminHomepage,
  updateHomepage,
} = require('../controllers/actionFigureHomepageController');

// PUBLIC
router.get('/', getPublicHomepage);

// ADMIN
router.get('/admin', protect, isModeratorOrAdmin, getAdminHomepage);
router.put('/admin', protect, isModeratorOrAdmin, updateHomepage);

module.exports = router;