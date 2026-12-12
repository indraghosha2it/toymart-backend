
// const express = require('express');
// const router = express.Router();
// const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
// const {
//   getPublicContact, getAdminContact, updateContact,
//   resetContact, getRawData, submitContactForm,
// } = require('../controllers/contactController');

// // Public
// router.get('/', getPublicContact);
// router.get('/page', getPublicContact);
// router.post('/', submitContactForm);

// // Admin
// router.get('/admin', protect, isModeratorOrAdmin, getAdminContact);
// router.get('/admin/raw-data', protect, isModeratorOrAdmin, getRawData);
// router.put('/admin', protect, isModeratorOrAdmin, updateContact);
// router.post('/admin/reset', protect, isModeratorOrAdmin, resetContact);

// module.exports = router;




const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const {
  getPublicContact,
  getAdminContact,
  updateContact,
  resetContact,
  getRawData,
  submitContactForm,
} = require('../controllers/contactController');

// ---- Public ----
router.get('/', getPublicContact);
router.get('/page', getPublicContact);
router.post('/', submitContactForm);

// ---- Admin ----
router.get('/admin', protect, isModeratorOrAdmin, getAdminContact);
router.get('/admin/raw-data', protect, isModeratorOrAdmin, getRawData);
router.put('/admin', protect, isModeratorOrAdmin, updateContact);
router.post('/admin/reset', protect, isModeratorOrAdmin, resetContact);

module.exports = router;