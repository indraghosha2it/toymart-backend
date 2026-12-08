const mongoose = require('mongoose');

const saleBannerSchema = new mongoose.Schema({
  image: {
    type: String,
    required: [true, 'Banner image is required']
  },
  alt: {
    type: String,
    trim: true,
    maxlength: [150, 'Alt text cannot exceed 150 characters'],
    default: 'Sale banner'
  },
  displayOrder: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
saleBannerSchema.index({ displayOrder: 1 });
saleBannerSchema.index({ isActive: 1 });

module.exports = mongoose.model('SaleBanner', saleBannerSchema);