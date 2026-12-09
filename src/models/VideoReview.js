const mongoose = require('mongoose');

// ============================================================
// VIDEO REVIEW SECTION (single document — title + description)
// ============================================================
const videoReviewSectionSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'video-review'
    },
    title: {
      type: String,
      required: [true, 'Section title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    }
  },
  { timestamps: true }
);

const VideoReviewSection = mongoose.model('VideoReviewSection', videoReviewSectionSchema);

// ============================================================
// VIDEO REVIEW (individual review item)
// ============================================================
const videoReviewSchema = new mongoose.Schema(
  {
    mediaKind: {
      type: String,
      enum: ['video', 'image'],
      required: [true, 'Media type is required']
    },
    mediaUrl: {
      type: String,
      required: [true, 'Media file is required']
    },
    mediaPublicId: {
      type: String,
      default: ''
    },
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters']
    },
    productLink: {
      type: String,
      trim: true,
      default: ''
    },
   sentBy: {
  type: String,
  trim: true,           // ← remove `required: [true, ...]`
  default: '',
  maxlength: [120, 'Sent By cannot exceed 120 characters']
},
message: {
  type: String,
  trim: true,
  default: '',
  maxlength: [500, 'Message cannot exceed 500 characters']
},
    order: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

videoReviewSchema.index({ isActive: 1, order: 1, createdAt: 1 });

const VideoReview = mongoose.model('VideoReview', videoReviewSchema);

module.exports = { VideoReview, VideoReviewSection };