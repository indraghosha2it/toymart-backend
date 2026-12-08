const { SectionReview, LegacyReviewSettings } = require('../models/ReviewSection');

const reviewRecordFilter = {
  $or: [{ recordType: 'review' }, { recordType: { $exists: false } }]
};

const getOrCreateSectionSettings = async () => {
  let settings = await SectionReview.findOne({ recordType: 'section' });
  if (settings) return settings;

  const legacySettings = await LegacyReviewSettings.findOne().lean();
  const values = {
    backgroundImage: legacySettings?.backgroundImage || '',
    isActive: legacySettings?.isActive !== false
  };
  if (legacySettings?.updatedBy) values.updatedBy = legacySettings.updatedBy;

  try {
    settings = await SectionReview.findOneAndUpdate(
      { recordType: 'section' },
      {
        $setOnInsert: {
          recordType: 'section',
          ...values
        }
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
  } catch (error) {
    if (error.code !== 11000) throw error;
    settings = await SectionReview.findOne({ recordType: 'section' });
  }
  return settings;
};

// PUBLIC
const getPublicReviews = async (req, res) => {
  try {
    const reviews = await SectionReview.find({
      $and: [reviewRecordFilter, { isActive: true }]
    })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    const settings = await getOrCreateSectionSettings();

    res.json({
      success: true,
      data: {
        reviews,
        section: {
          backgroundImage: settings?.backgroundImage || '',
          isActive: settings?.isActive !== false
        }
      }
    });
  } catch (error) {
    console.error('❌ Get public reviews error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ADMIN
const getAdminReviews = async (req, res) => {
  try {
    const reviews = await SectionReview.find(reviewRecordFilter)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    const settings = await getOrCreateSectionSettings();

    res.json({
      success: true,
      data: {
        reviews,
        section: {
          backgroundImage: settings?.backgroundImage || '',
          isActive: settings?.isActive !== false
        }
      }
    });
  } catch (error) {
    console.error('❌ Get admin reviews error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// CREATE
const createReview = async (req, res) => {
  try {
    const { name, relationship, review, profilePhoto, rating, displayOrder, isActive } = req.body;

    if (!name || !review) {
      return res.status(400).json({ success: false, error: 'Name and review text are required' });
    }
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
    }

    let finalOrder = displayOrder;
    if (finalOrder === undefined || finalOrder === null) {
      const last = await SectionReview.findOne(reviewRecordFilter)
        .sort({ displayOrder: -1 })
        .lean();
      finalOrder = last ? (last.displayOrder || 0) + 1 : 0;
    }

    const created = await SectionReview.create({
      name,
      relationship: relationship || '',
      review,
      profilePhoto: profilePhoto || '',
      rating,
      displayOrder: finalOrder,
      isActive: isActive !== false
    });

    res.status(201).json({ success: true, data: created, message: 'Review created successfully' });
  } catch (error) {
    console.error('❌ Create review error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// UPDATE
const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, relationship, review, profilePhoto, rating, displayOrder, isActive } = req.body;

    const existing = await SectionReview.findOne({
      _id: id,
      ...reviewRecordFilter
    });
    if (!existing) return res.status(404).json({ success: false, error: 'Review not found' });

    if (name !== undefined) existing.name = name;
    if (relationship !== undefined) existing.relationship = relationship;
    if (review !== undefined) existing.review = review;
    if (profilePhoto !== undefined) existing.profilePhoto = profilePhoto;
    if (rating !== undefined) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
      }
      existing.rating = rating;
    }
    if (displayOrder !== undefined) existing.displayOrder = displayOrder;
    if (isActive !== undefined) existing.isActive = isActive !== false;

    await existing.save();
    res.json({ success: true, data: existing, message: 'Review updated successfully' });
  } catch (error) {
    console.error('❌ Update review error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// DELETE
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await SectionReview.findOneAndDelete({
      _id: id,
      ...reviewRecordFilter
    });
    if (!deleted) return res.status(404).json({ success: false, error: 'Review not found' });
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error('❌ Delete review error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// TOGGLE
const toggleReviewStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await SectionReview.findOne({
      _id: id,
      ...reviewRecordFilter
    });
    if (!existing) return res.status(404).json({ success: false, error: 'Review not found' });

    existing.isActive = !existing.isActive;
    await existing.save();

    res.json({
      success: true,
      data: existing,
      message: `Review ${existing.isActive ? 'shown' : 'hidden'}`
    });
  } catch (error) {
    console.error('❌ Toggle review error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// REORDER
const reorderReviews = async (req, res) => {
  try {
    const { orders } = req.body;
    if (!Array.isArray(orders)) {
      return res.status(400).json({ success: false, error: 'orders must be an array' });
    }

    const bulkOps = orders
      .filter((o) => o && o.id)
      .map((o) => ({
        updateOne: {
          filter: { _id: o.id, ...reviewRecordFilter },
          update: { $set: { displayOrder: o.displayOrder } }
        }
      }));

    if (bulkOps.length) await SectionReview.bulkWrite(bulkOps);

    const updated = await SectionReview.find(reviewRecordFilter)
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    res.json({ success: true, data: updated, message: 'Reviews reordered successfully' });
  } catch (error) {
    console.error('❌ Reorder reviews error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// SECTION SETTINGS
const updateSectionSettings = async (req, res) => {
  try {
    const { backgroundImage, isActive } = req.body;
    const settings = await getOrCreateSectionSettings();

    if (backgroundImage !== undefined) settings.backgroundImage = backgroundImage;
    if (isActive !== undefined) settings.isActive = isActive !== false;
    if (req.user?.id) settings.updatedBy = req.user.id;

    await settings.save();
    res.json({ success: true, data: settings, message: 'Review section settings saved' });
  } catch (error) {
    console.error('❌ Update section settings error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getPublicReviews,
  getAdminReviews,
  createReview,
  updateReview,
  deleteReview,
  toggleReviewStatus,
  reorderReviews,
  updateSectionSettings
};