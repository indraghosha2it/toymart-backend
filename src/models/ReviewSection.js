const mongoose = require('mongoose');

// ============================================================
// INDIVIDUAL SECTION REVIEW
// — unique model name so it does NOT collide with the
//   product review model already in the project
// ============================================================
const sectionReviewSchema = new mongoose.Schema(
  {
    recordType: {
      type: String,
      enum: ['review', 'section'],
      default: 'review'
    },
    name: {
      type: String,
      required: function () {
        return this.recordType === 'review';
      },
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 characters']
    },
    relationship: {
      type: String,
      trim: true,
      default: '',
      maxlength: [120, 'Relationship cannot exceed 120 characters']
    },
    review: {
      type: String,
      required: function () {
        return this.recordType === 'review';
      },
      default: ''
    },
    profilePhoto: {
      type: String,
      trim: true,
      default: ''
    },
    rating: {
      type: Number,
      required: function () {
        return this.recordType === 'review';
      },
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    backgroundImage: {
      type: String,
      trim: true,
      default: ''
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

sectionReviewSchema.index({ isActive: 1, displayOrder: 1 });
sectionReviewSchema.index({ createdAt: -1 });
sectionReviewSchema.index(
  { recordType: 1 },
  { unique: true, partialFilterExpression: { recordType: 'section' } }
);

// 👇 unique model name → collection "sectionreviews"
const SectionReview =
  mongoose.models.SectionReview ||
  mongoose.model('SectionReview', sectionReviewSchema);

// Legacy collection is only read to migrate existing settings into SectionReview.
const LegacyReviewSettings =
  mongoose.models.ReviewSettings ||
  mongoose.model(
    'ReviewSettings',
    new mongoose.Schema(
      {
        backgroundImage: { type: String, trim: true, default: '' },
        isActive: { type: Boolean, default: true },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
      },
      { timestamps: true }
    )
  );

module.exports = { SectionReview, LegacyReviewSettings };