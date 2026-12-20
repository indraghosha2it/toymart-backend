// const AnimeCategory = require('../models/AnimeCategory');
// const { cloudinary } = require('../config/cloudinary');

// const getAnimeCategories = async (req, res) => {
//   try {
//     const categories = await AnimeCategory.find({ isActive: true })
//       .select('name image')
//       .sort({ name: 1 })
//       .lean();

//     res.json({ success: true, data: categories });
//   } catch (error) {
//     console.error('Get anime categories error:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message || 'Server error while fetching anime categories'
//     });
//   }
// };

// const createAnimeCategory = async (req, res) => {
//   try {
//     const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';

//     if (!name || name.length > 100) {
//       if (req.file) {
//         try {
//           await cloudinary.uploader.destroy(req.file.filename);
//         } catch (cleanupError) {
//           console.error('Error deleting anime category image for invalid request:', cleanupError);
//         }
//       }
//       return res.status(400).json({
//         success: false,
//         error: name ? 'Anime category name cannot exceed 100 characters' : 'Anime category name is required'
//       });
//     }

//     if (!req.file) {
//       return res.status(400).json({ success: false, error: 'Anime category image is required' });
//     }

//     const existingCategory = await AnimeCategory.findOne({
//       name: { $regex: `^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
//     });
//     if (existingCategory) {
//       await cloudinary.uploader.destroy(req.file.filename);
//       return res.status(409).json({ success: false, error: 'Anime category with this name already exists' });
//     }

//     const category = await AnimeCategory.create({
//       name,
//       image: { url: req.file.path, publicId: req.file.filename },
//       createdBy: req.user.id
//     });

//     res.status(201).json({
//       success: true,
//       data: category,
//       message: 'Anime category created successfully'
//     });
//   } catch (error) {
//     console.error('Create anime category error:', error);
//     if (req.file) {
//       try {
//         await cloudinary.uploader.destroy(req.file.filename);
//       } catch (cleanupError) {
//         console.error('Error deleting failed anime category image upload:', cleanupError);
//       }
//     }

//     res.status(error.code === 11000 ? 409 : 500).json({
//       success: false,
//       error: error.code === 11000
//         ? 'Anime category with this name already exists'
//         : error.message || 'Server error while creating anime category'
//     });
//   }
// };

// module.exports = { getAnimeCategories, createAnimeCategory };


const AnimeCategory = require('../models/AnimeCategory');
const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// ------------------------------------------------------------
// Helper: count products linked to a category
// ------------------------------------------------------------
const countProductsForCategory = async (categoryId, categoryName) => {
  try {
    // Match by ObjectId reference OR by legacy name string
    const query = {
      $or: [
        { animeCategory: categoryId },
        { animeCategoryId: categoryId },
      ],
    };
    if (categoryName) {
      query.$or.push(
        { animeCategory: categoryName },
        { animeCategoryName: categoryName }
      );
    }
    return await Product.countDocuments(query);
  } catch (error) {
    console.error('Count products for category error:', error);
    return 0;
  }
};

// ------------------------------------------------------------
// GET all anime categories (public) — includes productCount
// ------------------------------------------------------------
const getAnimeCategories = async (req, res) => {
  try {
    const categories = await AnimeCategory.find({ isActive: true })
      .select('name image isActive createdAt updatedAt')
      .sort({ name: 1 })
      .lean();

    // Attach product counts
    const withCounts = await Promise.all(
      categories.map(async (cat) => ({
        ...cat,
        productCount: await countProductsForCategory(cat._id, cat.name),
      }))
    );

    res.json({ success: true, data: withCounts });
  } catch (error) {
    console.error('Get anime categories error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching anime categories'
    });
  }
};

// ------------------------------------------------------------
// CREATE anime category (admin only)
// ------------------------------------------------------------
const createAnimeCategory = async (req, res) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';

    if (!name || name.length > 100) {
      if (req.file) {
        try {
          await cloudinary.uploader.destroy(req.file.filename);
        } catch (cleanupError) {
          console.error('Error deleting anime category image for invalid request:', cleanupError);
        }
      }
      return res.status(400).json({
        success: false,
        error: name ? 'Anime category name cannot exceed 100 characters' : 'Anime category name is required'
      });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Anime category image is required' });
    }

    const existingCategory = await AnimeCategory.findOne({
      name: { $regex: `^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    });
    if (existingCategory) {
      await cloudinary.uploader.destroy(req.file.filename);
      return res.status(409).json({ success: false, error: 'Anime category with this name already exists' });
    }

    const category = await AnimeCategory.create({
      name,
      image: { url: req.file.path, publicId: req.file.filename },
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      data: category,
      message: 'Anime category created successfully'
    });
  } catch (error) {
    console.error('Create anime category error:', error);
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (cleanupError) {
        console.error('Error deleting failed anime category image upload:', cleanupError);
      }
    }

    res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      error: error.code === 11000
        ? 'Anime category with this name already exists'
        : error.message || 'Server error while creating anime category'
    });
  }
};

// ------------------------------------------------------------
// UPDATE anime category (admin only)
// ------------------------------------------------------------
const updateAnimeCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';

    if (!name || name.length > 100) {
      if (req.file) {
        try {
          await cloudinary.uploader.destroy(req.file.filename);
        } catch (cleanupError) {
          console.error('Error deleting uploaded image for invalid update:', cleanupError);
        }
      }
      return res.status(400).json({
        success: false,
        error: name ? 'Anime category name cannot exceed 100 characters' : 'Anime category name is required'
      });
    }

    const category = await AnimeCategory.findById(id);
    if (!category) {
      if (req.file) {
        try {
          await cloudinary.uploader.destroy(req.file.filename);
        } catch (cleanupError) {
          console.error('Error deleting uploaded image for missing category:', cleanupError);
        }
      }
      return res.status(404).json({ success: false, error: 'Anime category not found' });
    }

    // Duplicate name check (exclude self)
    const duplicate = await AnimeCategory.findOne({
      _id: { $ne: id },
      name: { $regex: `^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' }
    });
    if (duplicate) {
      if (req.file) {
        try {
          await cloudinary.uploader.destroy(req.file.filename);
        } catch (cleanupError) {
          console.error('Error deleting uploaded image for duplicate name:', cleanupError);
        }
      }
      return res.status(409).json({ success: false, error: 'Anime category with this name already exists' });
    }

    category.name = name;

    // If a new image was uploaded, replace it and delete the old one
    if (req.file) {
      const oldPublicId = category.image?.publicId;
      category.image = { url: req.file.path, publicId: req.file.filename };
      if (oldPublicId) {
        try {
          await cloudinary.uploader.destroy(oldPublicId);
        } catch (cleanupError) {
          console.error('Error deleting old anime category image:', cleanupError);
        }
      }
    }

    await category.save();

    res.json({
      success: true,
      data: category,
      message: 'Anime category updated successfully'
    });
  } catch (error) {
    console.error('Update anime category error:', error);
    if (req.file) {
      try {
        await cloudinary.uploader.destroy(req.file.filename);
      } catch (cleanupError) {
        console.error('Error deleting failed update image upload:', cleanupError);
      }
    }
    res.status(error.code === 11000 ? 409 : 500).json({
      success: false,
      error: error.code === 11000
        ? 'Anime category with this name already exists'
        : error.message || 'Server error while updating anime category'
    });
  }
};

// ------------------------------------------------------------
// DELETE anime category (admin only) — blocked if products exist
// ------------------------------------------------------------
const deleteAnimeCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await AnimeCategory.findById(id);
    if (!category) {
      return res.status(404).json({ success: false, error: 'Anime category not found' });
    }

    // Block deletion if any product references this category
    const productCount = await countProductsForCategory(category._id, category.name);
    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        error: `Cannot delete this category. It is used by ${productCount} product${productCount === 1 ? '' : 's'}.`
      });
    }

    // Delete image from Cloudinary (best-effort)
    if (category.image?.publicId) {
      try {
        await cloudinary.uploader.destroy(category.image.publicId);
      } catch (cleanupError) {
        console.error('Error deleting anime category image from Cloudinary:', cleanupError);
      }
    }

    await category.deleteOne();

    res.json({
      success: true,
      message: 'Anime category deleted successfully'
    });
  } catch (error) {
    console.error('Delete anime category error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while deleting anime category'
    });
  }
};

// ------------------------------------------------------------
// TOGGLE active status (admin only)
// ------------------------------------------------------------
const toggleAnimeCategoryStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await AnimeCategory.findById(id);
    if (!category) {
      return res.status(404).json({ success: false, error: 'Anime category not found' });
    }

    category.isActive = !category.isActive;
    await category.save();

    res.json({
      success: true,
      data: category,
      message: `Anime category ${category.isActive ? 'activated' : 'deactivated'}`
    });
  } catch (error) {
    console.error('Toggle anime category status error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while toggling anime category status'
    });
  }
};

module.exports = {
  getAnimeCategories,
  createAnimeCategory,
  updateAnimeCategory,
  deleteAnimeCategory,
  toggleAnimeCategoryStatus
};