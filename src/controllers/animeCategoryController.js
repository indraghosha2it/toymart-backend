const AnimeCategory = require('../models/AnimeCategory');
const { cloudinary } = require('../config/cloudinary');

const getAnimeCategories = async (req, res) => {
  try {
    const categories = await AnimeCategory.find({ isActive: true })
      .select('name image')
      .sort({ name: 1 })
      .lean();

    res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Get anime categories error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching anime categories'
    });
  }
};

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

module.exports = { getAnimeCategories, createAnimeCategory };
