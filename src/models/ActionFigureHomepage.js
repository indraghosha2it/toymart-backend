const mongoose = require('mongoose');

const ProductRefSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    displayOrder: { type: Number, default: 0 },
    // Cached display fields so admin & public pages never show raw IDs
    productName: { type: String, default: '' },
    skuCode: { type: String, default: '' },
    brand: { type: String, default: '' },
    image: { type: String, default: '' },
  },
  { _id: false }
);

const CollectionBannerSchema = new mongoose.Schema(
  {
    id: { type: String, default: '' },
    mediaUrl: { type: String, default: '' },
    tagline: { type: String, default: '' },
    title: { type: String, default: '' },
    titleHighlight: { type: String, default: '' },
    description: { type: String, default: '' },
    text: { type: String, default: '' }, // legacy
    buttonLabel: { type: String, default: '' },
    buttonLink: { type: String, default: '' },
    displayOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

const WhyCardSchema = new mongoose.Schema(
  {
    icon: { type: String, default: '' },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const CustomSectionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    enabled: { type: Boolean, default: true },
    title: { type: String, default: '' },
    products: [ProductRefSchema],
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const ActionFigureHomepageSchema = new mongoose.Schema(
  {
    singleton: { type: String, default: 'action-figure-homepage', unique: true },

    sectionOrder: {
      type: [String],
      default: [
        'hero',
        'animeUniverse',
        'trending',
        'collectionBanners',
        'allProducts',
        'justArrived',
        'whyShop',
      ],
    },

    hero: {
      enabled: { type: Boolean, default: true },
      mediaUrl: { type: String, default: '' },
      mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
      tagline: { type: String, default: '' },
      title: { type: String, default: '' },
      titleHighlight: { type: String, default: '' },
      description: { type: String, default: '' },
      text: { type: String, default: '' }, // legacy
      buttonLabel: { type: String, default: '' },
      buttonLink: { type: String, default: '' },
    },

    animeUniverse: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'Shop by Anime Universe' },
    },

    trending: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'Trending Figures' },
      description: { type: String, default: '' },
      products: [ProductRefSchema],
    },

    collectionBanners: {
      enabled: { type: Boolean, default: true },
      banners: [CollectionBannerSchema],
    },

    allProducts: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'All Products' },
    },

    justArrived: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'Just Arrived' },
      products: [ProductRefSchema],
    },

    whyShop: {
      enabled: { type: Boolean, default: true },
      title: { type: String, default: 'Why Shop With Toy Mart?' },
      cards: [WhyCardSchema],
    },

    customSections: [CustomSectionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActionFigureHomepage', ActionFigureHomepageSchema);