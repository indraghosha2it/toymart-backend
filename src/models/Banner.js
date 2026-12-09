

// const mongoose = require('mongoose');

// // ============================================================
// // BANNER SLIDE SUB-SCHEMA
// // — only bgImage + optional link
// // ============================================================
// const bannerSlideSchema = new mongoose.Schema({
//   bgImage: {
//     type: String,
//     required: [true, 'Background image is required']
//   },
//   ctaHref: {
//     type: String,
//     trim: true,
//     default: '' // optional — empty means no navigation
//   },
//   displayOrder: {
//     type: Number,
//     default: 0
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   }
// });

// // ============================================================
// // FEATURE SUB-SCHEMA
// // — floating bar below the hero (4 fixed slots)
// // ============================================================
// const featureSchema = new mongoose.Schema({
//   icon: {
//     type: String,
//     trim: true,
//     default: '',
//     maxlength: [8, 'Icon must be a single emoji or short string']
//   },
//   title: {
//     type: String,
//     trim: true,
//     default: '',
//     maxlength: [40, 'Feature title cannot exceed 40 characters']
//   },
//   order: {
//     type: Number,
//     default: 0
//   }
// });

// // ============================================================
// // MAIN BANNER DOCUMENT (singleton pattern)
// // — one document holds slides + features
// // ============================================================
// const bannerConfigSchema = new mongoose.Schema(
//   {
//     slides: [bannerSlideSchema],
//     features: {
//       type: [featureSchema],
//       validate: {
//         validator: (arr) => !arr || arr.length <= 4,
//         message: 'A maximum of 4 feature slots is allowed'
//       },
//       default: []
//     },

//     // Global toggle
//     isActive: {
//       type: Boolean,
//       default: true
//     },

//     updatedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: 'User'
//     }
//   },
//   {
//     timestamps: true
//   }
// );

// bannerConfigSchema.index({ isActive: 1 });
// bannerConfigSchema.index({ updatedAt: -1 });

// const Banner =
//   mongoose.models.Banner || mongoose.model('Banner', bannerConfigSchema);

// module.exports = Banner;


const mongoose = require('mongoose');

// ============================================================
// BANNER SLIDE SUB-SCHEMA
// ============================================================
const bannerSlideSchema = new mongoose.Schema({
  bgImage: {
    type: String,
    required: [true, 'Background image is required']
  },
  ctaHref: {
    type: String,
    trim: true,
    default: ''
  },
  displayOrder: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// ============================================================
// FEATURE SUB-SCHEMA
// ============================================================
const featureSchema = new mongoose.Schema({
  icon: {
    type: String,
    trim: true,
    default: '',
    maxlength: [8, 'Icon must be a single emoji or short string']
  },
  title: {
    type: String,
    trim: true,
    default: '',
    maxlength: [40, 'Feature title cannot exceed 40 characters']
  },
  order: {
    type: Number,
    default: 0
  }
});

// ============================================================
// VIDEO SUB-SCHEMA
// ============================================================
const videoSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      enum: ['upload', 'youtube'],
      default: 'upload'
    },
    videoUrl: {
      type: String,
      trim: true,
      default: ''
    },
    publicId: {
      type: String,
      trim: true,
      default: ''
    },
    youtubeId: {
      type: String,
      trim: true,
      default: ''
    },
    posterImage: {
      type: String,
      trim: true,
      default: ''
    },
    ctaHref: {
      type: String,
      trim: true,
      default: ''
    },
    autoplay: { type: Boolean, default: true },
    loop: { type: Boolean, default: true },
    muted: { type: Boolean, default: true }
  },
  { _id: false }
);

// ============================================================
// MAIN BANNER DOCUMENT (singleton)
// ============================================================
const bannerConfigSchema = new mongoose.Schema(
  {
    slides: [bannerSlideSchema],

    // ✅ Array-form validator — never gets a `next` callback
    features: {
      type: [featureSchema],
      default: [],
      validate: [
        {
          validator: function (arr) {
            return !arr || arr.length <= 4;
          },
          message: 'A maximum of 4 feature slots is allowed'
        }
      ]
    },

    mediaMode: {
      type: String,
      enum: ['image', 'video'],
      default: 'image'
    },

    video: {
      type: videoSchema,
      default: () => ({})
    },

    isActive: {
      type: Boolean,
      default: true
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { timestamps: true }
);

bannerConfigSchema.index({ isActive: 1 });
bannerConfigSchema.index({ updatedAt: -1 });

// ============================================================
// GUARD — when mediaMode === 'video', a video source must exist
// ✅ Async hook, NO `next` parameter, NO `next()` call
// ============================================================
bannerConfigSchema.pre('validate', async function () {
  if (this.mediaMode === 'video') {
    const v = this.video || {};
    const hasUpload = !!v.videoUrl;
    const hasYoutube = !!v.youtubeId;
    if (!hasUpload && !hasYoutube) {
      this.invalidate(
        'video',
        'Video mode requires either an uploaded video or a YouTube link'
      );
    }
  }
  // No next() — async hooks resolve automatically
});

const Banner =
  mongoose.models.Banner || mongoose.model('Banner', bannerConfigSchema);

module.exports = Banner;