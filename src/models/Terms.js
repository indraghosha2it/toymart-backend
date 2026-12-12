

const mongoose = require('mongoose');

// ============================================================
// TERMS SECTION SUB-SCHEMA
// ============================================================

const termsSectionSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  title: { type: String, required: true, trim: true },
  icon: {
    type: String,
    enum: [
      'FaFileContract', 'FaShoppingBag', 'FaCreditCard', 'FaTruck',
      'FaHands', 'FaUserShield', 'FaLock', 'FaBalanceScale',
      'FaExclamationTriangle',
    ],
    default: 'FaFileContract',
  },
  description: { type: String, required: true, trim: true },
  details: [{ type: String, trim: true }],
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 },
});

// ============================================================
// MAIN TERMS SCHEMA — Nishita's Collection defaults
// ============================================================

const termsSchema = new mongoose.Schema(
  {
    heroTitle: {
      type: String,
      default: 'Terms & Conditions',
    },
    heroDescription: {
      type: String,
      default:
        'Please read these terms carefully before using our website and services. By accessing our platform, you agree to be bound by these terms.',
    },
    introText: {
      type: String,
      default:
        'Welcome to Toy Mart. These Terms & Conditions ("Terms") govern your use of the Toy Mart website, mobile application, and all related services (collectively, the "Platform"). By accessing or using our Platform, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Platform.',
    },
    heroImage: {
      type: String,
      default: '/images/terms-hero.jpg',
    },
    ctaImage: {
      type: String,
      default: '/images/terms-cta.jpg',
    },
    sections: [termsSectionSchema],
    lastUpdated: {
      type: String,
      default: new Date().toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric',
      }),
    },
    isActive: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

termsSchema.index({ isActive: 1 });
termsSchema.index({ updatedAt: -1 });

module.exports = mongoose.model('Terms', termsSchema);