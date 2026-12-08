const SaleBanner = require('../models/SaleBanner');

// ============================================================
// PUBLIC
// ============================================================

// @desc    Get all active sale banners
// @route   GET /api/sale-banners
// @access  Public
const getPublicSaleBanners = async (req, res) => {
  try {
    const banners = await SaleBanner.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: -1 })
      .select('-createdBy -updatedBy -__v');

    res.json({
      success: true,
      count: banners.length,
      data: banners
    });
  } catch (error) {
    console.error('Get public sale banners error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching sale banners'
    });
  }
};

// ============================================================
// ADMIN
// ============================================================

// @desc    Get all sale banners (admin)
// @route   GET /api/sale-banners/admin
// @access  Private (Admin/Moderator)
const getAdminSaleBanners = async (req, res) => {
  try {
    const banners = await SaleBanner.find().sort({
      displayOrder: 1,
      createdAt: -1
    });

    res.json({
      success: true,
      count: banners.length,
      data: banners
    });
  } catch (error) {
    console.error('Get admin sale banners error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching sale banners'
    });
  }
};

// @desc    Create a new sale banner
// @route   POST /api/sale-banners/admin
// @access  Private (Admin/Moderator)
const createSaleBanner = async (req, res) => {
  try {
    const { image, alt, displayOrder, isActive } = req.body;

    if (!image) {
      return res.status(400).json({
        success: false,
        error: 'Image is required'
      });
    }

    // Check for duplicate display order if provided
    if (displayOrder !== undefined) {
      const existing = await SaleBanner.findOne({ displayOrder });
      if (existing) {
        await SaleBanner.updateMany(
          { displayOrder: { $gte: displayOrder } },
          { $inc: { displayOrder: 1 } }
        );
      }
    }

    const banner = await SaleBanner.create({
      image,
      alt: alt || 'Sale banner',
      displayOrder: displayOrder || 0,
      isActive: isActive !== undefined ? isActive : true,
      createdBy: req.user.id,
      updatedBy: req.user.id
    });

    res.status(201).json({
      success: true,
      data: banner,
      message: 'Sale banner created successfully'
    });
  } catch (error) {
    console.error('Create sale banner error:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        error: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Server error while creating sale banner'
    });
  }
};

// @desc    Update a sale banner
// @route   PUT /api/sale-banners/admin/:id
// @access  Private (Admin/Moderator)
const updateSaleBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const { image, alt, displayOrder, isActive } = req.body;

    const banner = await SaleBanner.findById(id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        error: 'Sale banner not found'
      });
    }

    // Handle display order change
    if (displayOrder !== undefined && displayOrder !== banner.displayOrder) {
      if (displayOrder > banner.displayOrder) {
        await SaleBanner.updateMany(
          {
            displayOrder: { $gt: banner.displayOrder, $lte: displayOrder },
            _id: { $ne: id }
          },
          { $inc: { displayOrder: -1 } }
        );
      } else if (displayOrder < banner.displayOrder) {
        await SaleBanner.updateMany(
          {
            displayOrder: { $gte: displayOrder, $lt: banner.displayOrder },
            _id: { $ne: id }
          },
          { $inc: { displayOrder: 1 } }
        );
      }
      banner.displayOrder = displayOrder;
    }

    if (image !== undefined) banner.image = image;
    if (alt !== undefined) banner.alt = alt;
    if (isActive !== undefined) banner.isActive = isActive;
    banner.updatedBy = req.user.id;

    await banner.save();

    res.json({
      success: true,
      data: banner,
      message: 'Sale banner updated successfully'
    });
  } catch (error) {
    console.error('Update sale banner error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while updating sale banner'
    });
  }
};

// @desc    Delete a sale banner
// @route   DELETE /api/sale-banners/admin/:id
// @access  Private (Admin/Moderator)
const deleteSaleBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const banner = await SaleBanner.findById(id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        error: 'Sale banner not found'
      });
    }

    // Shift display order for remaining banners
    await SaleBanner.updateMany(
      { displayOrder: { $gt: banner.displayOrder } },
      { $inc: { displayOrder: -1 } }
    );

    await banner.deleteOne();

    res.json({
      success: true,
      message: 'Sale banner deleted successfully'
    });
  } catch (error) {
    console.error('Delete sale banner error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while deleting sale banner'
    });
  }
};

// @desc    Toggle sale banner active status
// @route   PATCH /api/sale-banners/admin/:id/toggle
// @access  Private (Admin/Moderator)
const toggleSaleBannerStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const banner = await SaleBanner.findById(id);
    if (!banner) {
      return res.status(404).json({
        success: false,
        error: 'Sale banner not found'
      });
    }

    banner.isActive = !banner.isActive;
    banner.updatedBy = req.user.id;
    await banner.save();

    res.json({
      success: true,
      data: banner,
      message: `Sale banner ${banner.isActive ? 'activated' : 'deactivated'} successfully`
    });
  } catch (error) {
    console.error('Toggle sale banner status error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while toggling sale banner status'
    });
  }
};

// @desc    Bulk reorder sale banners
// @route   PUT /api/sale-banners/admin/reorder
// @access  Private (Admin/Moderator)
const reorderSaleBanners = async (req, res) => {
  try {
    const { orders } = req.body;

    if (!orders || !Array.isArray(orders)) {
      return res.status(400).json({
        success: false,
        error: 'Orders array is required'
      });
    }

    const bulkOps = orders.map(({ id, displayOrder }) => ({
      updateOne: {
        filter: { _id: id },
        update: {
          displayOrder,
          updatedBy: req.user.id
        }
      }
    }));

    await SaleBanner.bulkWrite(bulkOps);

    const updated = await SaleBanner.find().sort({ displayOrder: 1 });

    res.json({
      success: true,
      data: updated,
      message: 'Sale banners reordered successfully'
    });
  } catch (error) {
    console.error('Reorder sale banners error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while reordering sale banners'
    });
  }
};

module.exports = {
  getPublicSaleBanners,
  getAdminSaleBanners,
  createSaleBanner,
  updateSaleBanner,
  deleteSaleBanner,
  toggleSaleBannerStatus,
  reorderSaleBanners
};