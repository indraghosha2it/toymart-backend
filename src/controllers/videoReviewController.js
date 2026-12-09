const { VideoReview, VideoReviewSection } = require('../models/VideoReview');

// ============================================================
// SECTION — PUBLIC
// ============================================================
const getPublicSection = async (req, res) => {
  try {
    let section = await VideoReviewSection.findOne({ key: 'video-review' }).lean();
    if (!section) {
      section = {
        key: 'video-review',
        title: 'Video Reviews',
        description: ''
      };
    }
    res.json({ success: true, data: section });
  } catch (error) {
    console.error('❌ Get review section error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching section'
    });
  }
};

// ============================================================
// SECTION — ADMIN
// ============================================================
const saveSection = async (req, res) => {
  try {
    const { title, description } = req.body || {};

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Section title is required'
      });
    }

    const section = await VideoReviewSection.findOneAndUpdate(
      { key: 'video-review' },
      {
        $set: {
          title: title.trim(),
          description: (description || '').trim()
        }
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    res.json({
      success: true,
      data: section,
      message: 'Section saved successfully'
    });
  } catch (error) {
    console.error('❌ Save review section error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while saving section'
    });
  }
};

// ============================================================
// REVIEWS — PUBLIC
// ============================================================
const getPublicReviews = async (req, res) => {
  try {
    const reviews = await VideoReview.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();
    res.json({ success: true, data: reviews });
  } catch (error) {
    console.error('❌ Get public reviews error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching reviews'
    });
  }
};

// ============================================================
// PUBLIC COMBINED — section + reviews in one payload
// ============================================================
const getPublicVideoReviewPage = async (req, res) => {
  try {
    const [section, reviews] = await Promise.all([
      VideoReviewSection.findOne({ key: 'video-review' }).lean(),
      VideoReview.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean()
    ]);
    res.json({
      success: true,
      data: {
        section: section || { key: 'video-review', title: 'Video Reviews', description: '' },
        reviews
      }
    });
  } catch (error) {
    console.error('❌ Get public review page error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching review page'
    });
  }
};

// ============================================================
// REVIEWS — ADMIN
// ============================================================
const getAdminReviews = async (req, res) => {
  try {
    const reviews = await VideoReview.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    res.json({ success: true, data: reviews });
  } catch (error) {
    console.error('❌ Get admin reviews error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching reviews'
    });
  }
};

const createReview = async (req, res) => {
  try {
    const {
      mediaKind,
      mediaUrl,
      mediaPublicId,
      productName,
      productLink,
      sentBy,
      message,
      order,
      isActive
    } = req.body || {};

    if (!mediaKind || !['video', 'image'].includes(mediaKind)) {
      return res.status(400).json({
        success: false,
        error: 'Media type must be "video" or "image"'
      });
    }
    if (!mediaUrl) {
      return res.status(400).json({
        success: false,
        error: 'Media file is required'
      });
    }
    if (!productName || !productName.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Product name is required'
      });
    }
    // Sent By required only for video reviews.
    if (mediaKind === 'video' && (!sentBy || !sentBy.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Sent By is required for video reviews'
      });
    }
    // Image reviews: Sent By and Message are optional.

    let finalOrder = order;
    if (finalOrder === undefined || finalOrder === null || finalOrder === '') {
      const last = await VideoReview.findOne().sort({ order: -1 }).select('order').lean();
      finalOrder = last ? last.order + 1 : 0;
    }

    const review = await VideoReview.create({
      mediaKind,
      mediaUrl,
      mediaPublicId: mediaPublicId || '',
      productName: productName.trim(),
      productLink: (productLink || '').trim(),
      sentBy: (sentBy || '').trim(),
      message: mediaKind === 'image' ? (message || '').trim() : '',
      order: Number(finalOrder) || 0,
      isActive: isActive !== undefined ? !!isActive : true
    });

    res.status(201).json({
      success: true,
      data: review,
      message: 'Review created successfully'
    });
  } catch (error) {
    console.error('❌ Create review error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while creating review'
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const review = await VideoReview.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }

    const fields = [
      'mediaKind',
      'mediaUrl',
      'mediaPublicId',
      'productName',
      'productLink',
      'sentBy',
      'message',
      'order',
      'isActive'
    ];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) review[f] = req.body[f];
    });

    // Trim string fields
    if (review.productName) review.productName = String(review.productName).trim();
    if (review.sentBy !== undefined) review.sentBy = String(review.sentBy || '').trim();
    if (review.message !== undefined) review.message = String(review.message || '').trim();
    if (review.productLink) review.productLink = String(review.productLink).trim();
    if (review.order !== undefined && review.order !== null && review.order !== '') {
      review.order = Number(review.order) || 0;
    }

    if (!review.mediaKind || !['video', 'image'].includes(review.mediaKind)) {
      return res.status(400).json({
        success: false,
        error: 'Media type must be "video" or "image"'
      });
    }
    if (!review.mediaUrl) {
      return res.status(400).json({
        success: false,
        error: 'Media file is required'
      });
    }
    if (!review.productName) {
      return res.status(400).json({
        success: false,
        error: 'Product name is required'
      });
    }
    // Sent By required only for videos.
    if (review.mediaKind === 'video' && !review.sentBy) {
      return res.status(400).json({
        success: false,
        error: 'Sent By is required for video reviews'
      });
    }
    // Clear message when kind is video (parity with admin UI)
    if (review.mediaKind === 'video') {
      review.message = '';
    }
    // Image reviews: Sent By and Message are optional.

    await review.save();

    res.json({
      success: true,
      data: review,
      message: 'Review updated successfully'
    });
  } catch (error) {
    console.error('❌ Update review error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while updating review'
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await VideoReview.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }
    await review.deleteOne();
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error('❌ Delete review error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while deleting review'
    });
  }
};

const toggleReviewStatus = async (req, res) => {
  try {
    const review = await VideoReview.findById(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }
    review.isActive = !review.isActive;
    await review.save();
    res.json({
      success: true,
      data: review,
      message: `Review ${review.isActive ? 'activated' : 'deactivated'}`
    });
  } catch (error) {
    console.error('❌ Toggle review error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while toggling review'
    });
  }
};

const reorderReviews = async (req, res) => {
  try {
    const { orders } = req.body || {};
    if (!Array.isArray(orders)) {
      return res.status(400).json({
        success: false,
        error: 'Orders array is required'
      });
    }

    const bulkOps = orders
      .filter((item) => item && item.id !== undefined)
      .map((item) => ({
        updateOne: {
          filter: { _id: item.id },
          update: { order: Number(item.order) || 0 }
        }
      }));

    if (bulkOps.length > 0) {
      await VideoReview.bulkWrite(bulkOps);
    }

    const reviews = await VideoReview.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();

    res.json({
      success: true,
      data: reviews,
      message: 'Reviews reordered successfully'
    });
  } catch (error) {
    console.error('❌ Reorder reviews error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while reordering reviews'
    });
  }
};

module.exports = {
  // section
  getPublicSection,
  saveSection,
  getPublicVideoReviewPage,
  // reviews
  getPublicReviews,
  getAdminReviews,
  createReview,
  updateReview,
  deleteReview,
  toggleReviewStatus,
  reorderReviews
};