
// const express = require('express');
// const router = express.Router();
// const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// const {
//   getPublicAbout, getAdminAbout, updateAbout, resetAbout,
// } = require('../controllers/aboutController');

// // Public
// router.get('/page', getPublicAbout);

// // Admin
// router.get('/',       protect, isModeratorOrAdmin, getAdminAbout);
// router.put('/',       protect, isModeratorOrAdmin, updateAbout);
// router.post('/reset', protect, isModeratorOrAdmin, resetAbout);

// module.exports = router;



const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getPublicAbout, getAdminAbout, updateAbout, resetAbout,
} = require('../controllers/aboutController');

// Public
router.get('/page', getPublicAbout);

// Admin
router.get('/',       protect, isModeratorOrAdmin, getAdminAbout);
router.put('/',       protect, isModeratorOrAdmin, updateAbout);
router.post('/reset', protect, isModeratorOrAdmin, resetAbout);

module.exports = router;