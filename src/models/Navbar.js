
// const mongoose = require('mongoose');

// // Navbar Item Schema - supports category-based items
// const navbarItemSchema = new mongoose.Schema({
//   id: {
//     type: String,
//     required: true
//   },
//   name: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   href: {
//     type: String,
//     trim: true
//   },
//   type: {
//     type: String,
//     enum: ['link', 'category', 'dropdown'],
//     default: 'link'
//   },
//   categoryId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Category',
//     default: null
//   },
//   // Reference path for subcategory (optional)
//   subcategoryId: {
//     type: mongoose.Schema.Types.ObjectId,
//     default: null
//   },
//   icon: {
//     type: String,
//     enum: ['Home', 'Zap', 'MapPin', 'Info', 'Phone', 'Package', 'User', 'Heart', 'Sparkles', 'Flower2', 'ShoppingBag', 'Truck', 'Store'],
//     default: 'Home'
//   },
//   order: {
//     type: Number,
//     default: 0
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   showInMobile: {
//     type: Boolean,
//     default: true
//   },
//   highlight: {
//     type: Boolean,
//     default: false
//   },
//   requiredRole: {
//     type: String,
//     enum: ['all', 'authenticated', 'admin', 'moderator', 'call_center_agent', 'super_admin'],
//     default: 'all'
//   }
// });

// // Outlet/Location Schema
// const outletSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     default: 'Main Outlet'
//   },
//   address: {
//     type: String,
//     default: ''
//   },
//   phone: {
//     type: String,
//     default: ''
//   },
//   email: {
//     type: String,
//     default: ''
//   },
//   googleMapsEmbedUrl: {
//     type: String,
//     default: ''
//   },
//   googleMapsLink: {
//     type: String,
//     default: ''
//   },
//   coordinates: {
//     lat: { type: Number, default: null },
//     lng: { type: Number, default: null }
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   }
// });

// // Main Navbar Schema
// const navbarSchema = new mongoose.Schema({
//   items: [navbarItemSchema],
  
//  logo: {
//   text: {
//     type: String,
//     default: "Nishat's Creation"    // ← CHANGED
//   },
//   highlightText: {
//     type: String,
//     default: 'Creation'
//   },
//     icon: {
//       type: String,
//       default: 'Flower2'
//     },
//     logoUrl: {
//       type: String,
//       default: ''
//     }
//   },
  
//   // Top bar settings
//   topBar: {
//     phone: {
//       type: String,
//       default: '+880 1XXXXXXXXX'
//     },
//     phoneLink: {
//       type: String,
//       default: '/contact'
//     },
//     showTrackOrder: {
//       type: Boolean,
//       default: true
//     },
//     trackOrderLink: {
//       type: String,
//       default: '/track'
//     },
//     trackOrderText: {
//       type: String,
//       default: 'Track Order'
//     },
//     showOutlet: {
//       type: Boolean,
//       default: true
//     },
//     outletText: {
//       type: String,
//       default: 'Our Outlet'
//     }
//   },
  
//   // Outlet information for modal
//   outlet: {
//     type: outletSchema,
//     default: () => ({})
//   },
  
//   // Search placeholder words
//   searchPlaceholders: {
//     type: [String],
//     default: [
//       'Search Products...',
//       'Makeup...',
//       'Skincare...',
//       'Hair Care...',
//       'Face cream...',
//       'Lipstick...',
//       'Serum...',
//       'Moisturizer...',
//       'Sunscreen...',
//       'Face wash...',
//       'Perfume...'
//     ]
//   },
  
//   // Styling
//   styling: {
//     primaryColor: {
//       type: String,
//       default: '#8B9D83'
//     },
//     primaryLight: {
//       type: String,
//       default: '#A8B8A0'
//     },
//     primaryDark: {
//       type: String,
//       default: '#6B7D63'
//     },
//     backgroundColor: {
//       type: String,
//       default: '#F1EFE3'
//     },
//     textColor: {
//       type: String,
//       default: '#292725'
//     },
//     accentColor: {
//       type: String,
//       default: '#d83a38'
//     }
//   },
  
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   updatedBy: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User'
//   }
// }, {
//   timestamps: true
// });

// // Indexes
// navbarSchema.index({ isActive: 1 });
// navbarSchema.index({ updatedAt: -1 });

// module.exports = mongoose.model('Navbar', navbarSchema);


const mongoose = require('mongoose');

// ============================================================
// DROPDOWN CONFIG (per nav item where type === 'dropdown')
// ============================================================
const dropdownConfigSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    showAllCategories: { type: Boolean, default: true },
    // Used only when showAllCategories === false (whitelist)
    selectedCategoryIds: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    ],
  },
  { _id: false }
);

// ============================================================
// NAVBAR ITEM SCHEMA
// ============================================================
const navbarItemSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  href: {
    type: String,
    trim: true,
    default: '',
  },
  type: {
    type: String,
    enum: ['link', 'category', 'dropdown'],
    default: 'link',
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null,
  },
  // Free-form icon name (lucide icon). No enum so new icons
  // can be added without touching the schema.
  icon: {
    type: String,
    default: 'Package',
    trim: true,
  },
  badge: {
    type: String,
    default: '',
    trim: true,
    maxlength: 20,
  },
  order: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  showInMobile: {
    type: Boolean,
    default: true,
  },
  requiredRole: {
    type: String,
    enum: [
      'all',
      'authenticated',
      'admin',
      'moderator',
      'call_center_agent',
      'super_admin',
    ],
    default: 'all',
  },
  // Only used when type === 'dropdown'
  dropdownConfig: {
    type: dropdownConfigSchema,
    default: undefined,
  },
});

// ============================================================
// OUTLET (kept for backward compat)
// ============================================================
const outletSchema = new mongoose.Schema({
  name: { type: String, default: 'Main Outlet' },
  address: { type: String, default: '' },
  phone: { type: String, default: '' },
  email: { type: String, default: '' },
  googleMapsEmbedUrl: { type: String, default: '' },
  googleMapsLink: { type: String, default: '' },
  coordinates: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
  },
  isActive: { type: Boolean, default: true },
});

// ============================================================
// MAIN NAVBAR SCHEMA
// ============================================================
const navbarSchema = new mongoose.Schema(
  {
    items: [navbarItemSchema],

    logo: {
      text: { type: String, default: 'TOY Mart' },
      highlightText: { type: String, default: 'Mart' },
      icon: { type: String, default: 'Flower2' },
      logoUrl: { type: String, default: '' },
    },

    topBar: {
      phone: { type: String, default: '+880 1XXXXXXXXX' },
      phoneLink: { type: String, default: '/contact' },
      showTrackOrder: { type: Boolean, default: true },
      trackOrderLink: { type: String, default: '/track-order' },
      trackOrderText: { type: String, default: 'Track Order' },
      showOutlet: { type: Boolean, default: false },
      outletText: { type: String, default: 'Our Outlet' },
    },

    outlet: {
      type: outletSchema,
      default: () => ({}),
    },

    searchPlaceholders: {
      type: [String],
      default: [
        'Search toys, brands, or age...',
        'Search "RC cars"...',
        'Search "soft toys"...',
        'Search "STEM kits"...',
        'Search "puzzles"...',
        'Search by brand...',
      ],
    },

    styling: {
      primaryColor: { type: String, default: '#2f686e' },
      primaryLight: { type: String, default: '#D4EDEE' },
      primaryDark: { type: String, default: '#1f4a4e' },
      backgroundColor: { type: String, default: '#FFFFFF' },
      textColor: { type: String, default: '#111827' },
      accentColor: { type: String, default: '#3279B7' },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

navbarSchema.index({ isActive: 1 });
navbarSchema.index({ updatedAt: -1 });

module.exports = mongoose.model('Navbar', navbarSchema);