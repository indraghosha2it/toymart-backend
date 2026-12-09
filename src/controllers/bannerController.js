

// const Banner = require('../models/Banner');

// // ============================================================
// // DEFAULT FEATURES (matches HeroBanner fallback)
// // ============================================================
// const DEFAULT_FEATURES = [
//   { icon: '🛡️', title: 'Safe & Ad-Free', order: 0 },
//   { icon: '⭐', title: 'Expert Curated', order: 1 },
//   { icon: '📚', title: 'Learn Through Play', order: 2 },
//   { icon: '❤️', title: 'For Ages 4–12', order: 3 }
// ];

// // ============================================================
// // HELPER: Create default banner config
// // ============================================================
// const createDefaultConfig = async (userId = null) => {
//   const defaultConfig = {
//     slides: [
//       {
//         bgImage: '/images/hh.PNG',
//         ctaHref: '/collection',
//         displayOrder: 0,
//         isActive: true
//       },
//       {
//         bgImage: '/images/hh2.PNG',
//         ctaHref: '/new-arrivals',
//         displayOrder: 1,
//         isActive: true
//       }
//     ],
//     features: DEFAULT_FEATURES,
//     isActive: true
//   };

//   if (userId) defaultConfig.updatedBy = userId;

//   return await Banner.create(defaultConfig);
// };

// // ============================================================
// // PUBLIC: Get homepage data (slides + features)
// // ============================================================
// const getBannerForHomepage = async (req, res) => {
//   res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
//   try {
//     let config = await Banner.findOne({ isActive: true });

//     if (!config) {
//       config = await createDefaultConfig();
//     }

//     // Filter active slides
//     const activeSlides = (config.slides || [])
//       .filter((s) => s.isActive !== false)
//       .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
//       .map((s) => ({
//         id: s._id,
//         bgImage: s.bgImage || '/images/hh.PNG',
//         ctaHref: s.ctaHref || '',
//         displayOrder: s.displayOrder || 0
//       }));

//     // Features (already fixed at 4 slots max)
//     const features = (config.features || [])
//       .slice()
//       .sort((a, b) => (a.order || 0) - (b.order || 0))
//       .map((f) => ({
//         id: f._id,
//         icon: f.icon || '',
//         title: f.title || ''
//       }));

//     res.json({
//       success: true,
//       data: {
//         slides: activeSlides,
//         features
//       }
//     });
//   } catch (error) {
//     console.error('❌ Get homepage banner error:', error);
//     res.json({
//       success: true,
//       data: { slides: [], features: [] },
//       error: error.message
//     });
//   }
// };

// // ============================================================
// // ADMIN: Get full banner config
// // ============================================================
// const getAdminBanner = async (req, res) => {
//   res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
//   try {
//     let config = await Banner.findOne();

//     if (!config) {
//       config = await createDefaultConfig(req.user.id);
//     }

//     res.json({
//       success: true,
//       data: config
//     });
//   } catch (error) {
//     console.error('❌ Get admin banner error:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message || 'Server error while fetching banner'
//     });
//   }
// };

// // ============================================================
// // ADMIN: Update full banner config
// // ============================================================
// const updateBanner = async (req, res) => {
//   try {
//     let config = await Banner.findOne();

//     if (!config) {
//       config = await createDefaultConfig(req.user.id);
//     }

//     const { slides, features, isActive } = req.body;

//     // ----- Slides -----
//     if (Array.isArray(slides)) {
//       config.slides = slides.map((s, idx) => ({
//         _id: s._id,
//         bgImage: s.bgImage,
//         ctaHref: s.ctaHref || '', // optional, no forced default
//         displayOrder:
//           s.displayOrder !== undefined ? s.displayOrder : idx,
//         isActive: s.isActive !== false
//       }));
//     }

//     // ----- Features (max 4) -----
//     if (Array.isArray(features)) {
//       config.features = features.slice(0, 4).map((f, idx) => ({
//         _id: f._id,
//         icon: f.icon || '',
//         title: f.title || '',
//         order: f.order !== undefined ? f.order : idx
//       }));
//     }

//     // ----- Global toggle -----
//     if (isActive !== undefined) {
//       config.isActive = isActive;
//     }

//     config.updatedBy = req.user.id;
//     await config.save();

//     res.json({
//       success: true,
//       data: config,
//       message: 'Banner updated successfully'
//     });
//   } catch (error) {
//     console.error('❌ Update banner error:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message || 'Server error while updating banner'
//     });
//   }
// };

// // ============================================================
// // ADMIN: Reset to defaults
// // ============================================================
// const resetBanner = async (req, res) => {
//   try {
//     await Banner.deleteMany({});
//     const config = await createDefaultConfig(req.user.id);

//     res.json({
//       success: true,
//       data: config,
//       message: 'Banner reset to default'
//     });
//   } catch (error) {
//     console.error('❌ Reset banner error:', error);
//     res.status(500).json({
//       success: false,
//       error: error.message || 'Server error while resetting banner'
//     });
//   }
// };

// // ============================================================
// // STATS
// // ============================================================
// const getBannerStats = async (req, res) => {
//   try {
//     const config = await Banner.findOne();

//     if (!config) {
//       return res.json({
//         success: true,
//         data: {
//           slides: 0,
//           activeSlides: 0,
//           features: 0
//         }
//       });
//     }

//     const slides = config.slides || [];
//     const features = config.features || [];

//     res.json({
//       success: true,
//       data: {
//         slides: slides.length,
//         activeSlides: slides.filter((s) => s.isActive !== false).length,
//         features: features.length
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// module.exports = {
//   getBannerForHomepage,
//   getAdminBanner,
//   updateBanner,
//   resetBanner,
//   getBannerStats
// };


const Banner = require('../models/Banner');

// ============================================================
// DEFAULT FEATURES
// ============================================================
const DEFAULT_FEATURES = [
  { icon: '🛡️', title: 'Safe & Ad-Free', order: 0 },
  { icon: '⭐', title: 'Expert Curated', order: 1 },
  { icon: '📚', title: 'Learn Through Play', order: 2 },
  { icon: '❤️', title: 'For Ages 4–12', order: 3 }
];

// ============================================================
// HELPERS
// ============================================================
const YOUTUBE_REGEX =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([\w-]{11})/;

const extractYouTubeId = (input) => {
  if (!input) return '';
  const s = String(input).trim();
  // Already just an ID
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(YOUTUBE_REGEX);
  return m ? m[1] : '';
};

const normalizeVideo = (video = {}) => {
  const source = video.source === 'youtube' ? 'youtube' : 'upload';
  const youtubeId =
    source === 'youtube'
      ? extractYouTubeId(video.youtubeId || video.youtubeUrl || '')
      : '';

  return {
    source,
    videoUrl: (video.videoUrl || '').trim(),
    publicId: (video.publicId || '').trim(),
    youtubeId,
    posterImage: (video.posterImage || '').trim(),
    ctaHref: (video.ctaHref || '').trim(),
    autoplay: video.autoplay !== false,
    loop: video.loop !== false,
    muted: video.muted !== false
  };
};

// Returns a video object only if it can actually be played
const getPlayableVideo = (config) => {
  if (!config || config.mediaMode !== 'video') return null;
  const v = config.video || {};
  const hasUpload = !!v.videoUrl;
  const hasYoutube = !!v.youtubeId;

  if (!hasUpload && !hasYoutube) return null;

  return {
    source: v.source === 'youtube' ? 'youtube' : 'upload',
    videoUrl: v.videoUrl || '',
    youtubeId: v.youtubeId || '',
    posterImage: v.posterImage || '',
    ctaHref: v.ctaHref || '',
    autoplay: v.autoplay !== false,
    loop: v.loop !== false,
    muted: v.muted !== false
  };
};

// ============================================================
// DEFAULT CONFIG
// ============================================================
const createDefaultConfig = async (userId = null) => {
  const defaultConfig = {
    slides: [
      {
        bgImage: '/images/hh.PNG',
        ctaHref: '/collection',
        displayOrder: 0,
        isActive: true
      },
      {
        bgImage: '/images/hh2.PNG',
        ctaHref: '/new-arrivals',
        displayOrder: 1,
        isActive: true
      }
    ],
    features: DEFAULT_FEATURES,
    mediaMode: 'image',
    video: {
      source: 'upload',
      videoUrl: '',
      youtubeId: '',
      posterImage: '',
      ctaHref: '',
      autoplay: true,
      loop: true,
      muted: true
    },
    isActive: true
  };

  if (userId) defaultConfig.updatedBy = userId;

  return await Banner.create(defaultConfig);
};

// ============================================================
// PUBLIC: Homepage data
// ============================================================
const getBannerForHomepage = async (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  try {
    let config = await Banner.findOne({ isActive: true });
    if (!config) config = await createDefaultConfig();

    const playableVideo = getPlayableVideo(config);

    // Image mode (or video broken → safe fallback to images)
    const activeSlides = (config.slides || [])
      .filter((s) => s.isActive !== false)
      .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
      .map((s) => ({
        id: s._id,
        bgImage: s.bgImage || '/images/hh.PNG',
        ctaHref: s.ctaHref || '',
        displayOrder: s.displayOrder || 0
      }));

    const features = (config.features || [])
      .slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((f) => ({
        id: f._id,
        icon: f.icon || '',
        title: f.title || ''
      }));

    res.json({
      success: true,
      data: {
        mediaMode: playableVideo ? 'video' : 'image',
        slides: playableVideo ? [] : activeSlides,
        features,
        video: playableVideo
      }
    });
  } catch (error) {
    console.error('❌ Get homepage banner error:', error);
    res.json({
      success: true,
      data: { mediaMode: 'image', slides: [], features: [], video: null },
      error: error.message
    });
  }
};

// ============================================================
// ADMIN: Get full config
// ============================================================
const getAdminBanner = async (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  try {
    let config = await Banner.findOne();
    if (!config) config = await createDefaultConfig(req.user.id);

    res.json({ success: true, data: config });
  } catch (error) {
    console.error('❌ Get admin banner error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while fetching banner'
    });
  }
};

// ============================================================
// ADMIN: Update
// ============================================================
const updateBanner = async (req, res) => {
  try {
    let config = await Banner.findOne();
    if (!config) config = await createDefaultConfig(req.user.id);

    const { slides, features, isActive, mediaMode, video } = req.body;

    // ----- Media mode -----
    if (mediaMode === 'image' || mediaMode === 'video') {
      config.mediaMode = mediaMode;
    }

    // ----- Slides -----
    if (Array.isArray(slides)) {
      config.slides = slides.map((s, idx) => ({
        _id: s._id,
        bgImage: s.bgImage,
        ctaHref: s.ctaHref || '',
        displayOrder:
          s.displayOrder !== undefined ? s.displayOrder : idx,
        isActive: s.isActive !== false
      }));
    }

    // ----- Features (max 4) -----
    if (Array.isArray(features)) {
      config.features = features.slice(0, 4).map((f, idx) => ({
        _id: f._id,
        icon: f.icon || '',
        title: f.title || '',
        order: f.order !== undefined ? f.order : idx
      }));
    }

    // ----- Video -----
    if (video && typeof video === 'object') {
      config.video = normalizeVideo(video);
    }

    // ----- Global toggle -----
    if (isActive !== undefined) {
      config.isActive = isActive;
    }

    config.updatedBy = req.user.id;

    // Validate. In video mode, we MUST have a source.
    try {
      await config.validate();
    } catch (validationErr) {
      return res.status(400).json({
        success: false,
        error:
          validationErr.errors?.video?.message ||
          validationErr.message ||
          'Validation failed'
      });
    }

    await config.save();

    res.json({
      success: true,
      data: config,
      message: 'Banner updated successfully'
    });
  } catch (error) {
    console.error('❌ Update banner error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while updating banner'
    });
  }
};

// ============================================================
// ADMIN: Reset
// ============================================================
const resetBanner = async (req, res) => {
  try {
    await Banner.deleteMany({});
    const config = await createDefaultConfig(req.user.id);

    res.json({
      success: true,
      data: config,
      message: 'Banner reset to default'
    });
  } catch (error) {
    console.error('❌ Reset banner error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error while resetting banner'
    });
  }
};

// ============================================================
// STATS
// ============================================================
const getBannerStats = async (req, res) => {
  try {
    const config = await Banner.findOne();

    if (!config) {
      return res.json({
        success: true,
        data: {
          slides: 0,
          activeSlides: 0,
          features: 0,
          mediaMode: 'image',
          hasVideo: false
        }
      });
    }

    const slides = config.slides || [];
    const features = config.features || [];
    const v = config.video || {};
    const hasVideo = !!(v.videoUrl || v.youtubeId);

    res.json({
      success: true,
      data: {
        slides: slides.length,
        activeSlides: slides.filter((s) => s.isActive !== false).length,
        features: features.length,
        mediaMode: config.mediaMode || 'image',
        hasVideo
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getBannerForHomepage,
  getAdminBanner,
  updateBanner,
  resetBanner,
  getBannerStats
};