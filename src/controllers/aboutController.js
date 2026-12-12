

// const About = require('../models/About');

// // ============================================================
// // DEFAULT DATA
// // ============================================================

// const defaultAbout = () => ({
//   hero: {
//     sectionName: 'Hero',
//     image: '/images/about1.jpg',
//     imageAlt: 'Handcrafted traditional work',
//     badge: 'আমাদের গল্প',
//     title: 'ঐতিহ্যের ছোঁয়ায়',
//     highlightedText: 'হাতের ভালোবাসা',
//     description:
//       'ব্লকপ্রিন্ট, অ্যাপ্লিক ও যশোরের হাতের কাজের ঐতিহ্যকে ধারণ করে তৈরি হয় আমাদের প্রতিটি পণ্য। নিজস্ব কারখানা ও দক্ষ কারিগরদের হাতে প্রতিটি নকশা পায় আলাদা একটি গল্প।',
//     primaryButton: { text: 'আমাদের গল্প জানুন', link: '#brand-story', isActive: true },
//   },

//   brandStory: {
//     sectionName: 'Brand Story',
//     images: [
//       { url: '/images/about2.jpg', alt: 'Our workshop', displayOrder: 0, isActive: true },
//       { url: '/images/about1.jpg', alt: 'Craft detail',  displayOrder: 1, isActive: true },
//     ],
//     imageCaption: 'আমাদের নিজস্ব কারখানা',
//     badge: 'আমাদের সম্পর্কে',
//     title: 'বিস্তৃত ঐতিহ্য,',
//     highlightedText: 'স্বপ্নে নতুন প্রজন্ম',
//     description:
//       'আমাদের বিশ্বাস, একটি পোশাক শুধু পোশাক নয়—এর সঙ্গে জড়িয়ে থাকে মানুষের গল্প, সংস্কৃতি, ঐতিহ্য এবং ভালোবাসা।',
//     features: [
//       { icon: 'FaLeaf',  title: 'দেশীয় কারুশিল্প', description: '', isActive: true },
//       { icon: 'FaUsers', title: 'দক্ষ কারিগর',     description: '', isActive: true },
//       { icon: 'FaHeart', title: 'ভালোবাসায় তৈরি', description: '', isActive: true },
//     ],
//   },

//   journey: {
//     sectionName: 'Journey',
//     badge: 'আমাদের যাত্রা',
//     title: 'শুরু থেকে',
//     highlightedText: 'আজ পর্যন্ত',
//     description:
//       'ছোট্ট একটি স্বপ্ন থেকে শুরু করে আজকের এই পথচলা—প্রতিটি ধাপে রয়েছে নতুন গল্প।',
//     items: [
//       { year: '২০১৮', title: 'শুরুটা এখান থেকেই', text: 'বাংলার ঐতিহ্যবাহী কারুশিল্প ও নকশাকে নতুনভাবে তুলে ধরার ছোট্ট একটি স্বপ্ন নিয়ে আমাদের যাত্রা শুরু।', image: '/images/about1.jpg', displayOrder: 0, isActive: true },
//       { year: '২০২০', title: 'নিজস্ব কারখানা',    text: 'দক্ষ কারিগরদের নিয়ে নিজস্ব কাজের জায়গা তৈরি করি, যেখানে প্রতিটি পণ্য তৈরি হয় যত্ন ও ভালোবাসায়।',   image: '/images/about2.jpg', displayOrder: 1, isActive: true },
//       { year: '২০২২', title: 'ঐতিহ্যের নতুন গল্প', text: 'ব্লকপ্রিন্ট, অ্যাপ্লিক ও যশোরের হাতের কাজকে আধুনিক পোশাকের সঙ্গে নতুনভাবে উপস্থাপন শুরু করি।',    image: '/images/about1.jpg', displayOrder: 2, isActive: true },
//       { year: '২০২৪', title: 'আরও বড় পরিবার',    text: 'দেশের বিভিন্ন প্রান্তের কারিগর ও শিল্পীদের সঙ্গে আমাদের কাজের পরিধি আরও বিস্তৃত হয়।',          image: '/images/about2.jpg', displayOrder: 3, isActive: true },
//       { year: '২০২৬', title: 'নতুন প্রজন্মের পথে', text: 'ঐতিহ্যকে সঙ্গে নিয়ে নতুন প্রজন্মের কাছে বাংলাদেশের নিজস্ব কারুশিল্প পৌঁছে দেওয়ার পথচলা।',           image: '/images/about1.jpg', displayOrder: 4, isActive: true },
//     ],
//   },

//   craftsmanship: {
//     sectionName: 'Craftsmanship',
//     badge: 'আমাদের কারুশিল্প',
//     title: 'যত্নে তৈরি,',
//     highlightedText: 'ঐতিহ্যের হাত ধরে',
//     description:
//       'প্রতিটি পণ্যের পেছনে রয়েছে একজন কারিগরের সময়, শ্রম এবং সৃজনশীলতা। আমরা সেই হাতের কাজকে সম্মান করি।',
//     button: { text: 'কারুশিল্প সম্পর্কে জানুন', link: '/crafts', isActive: true },
//     cards: [
//       { title: 'ব্লকপ্রিন্ট',       subtitle: 'হাতের ছোঁয়ায় তৈরি প্রতিটি নকশা', image: '/images/about/craft-1.jpg', displayOrder: 0, isActive: true },
//       { title: 'অ্যাপ্লিক',          subtitle: 'রঙ ও কাপড়ে গল্প বলার শিল্প',       image: '/images/about/craft-2.jpg', displayOrder: 1, isActive: true },
//       { title: 'যশোরের হাতের কাজ', subtitle: 'প্রজন্ম থেকে প্রজন্মের ঐতিহ্য',       image: '/images/about/craft-3.jpg', displayOrder: 2, isActive: true },
//     ],
//   },

//   artisan: {
//     sectionName: 'Artisan',
//     image: '/images/about/family.jpg',
//     imageAlt: 'Our artisan team',
//     badge: 'আমাদের পরিবার',
//     title: 'ঐতিহ্যের ছোঁয়ায়',
//     highlightedText: 'আমাদের গল্প',
//     description:
//       'আমাদের প্রতিটি কাজের পেছনে আছেন অক্লান্ত পরিশ্রম, ধৈর্য আর নিখুঁতভাবে কাজ করার ভালোবাসা।  যত্নশীল হাতের ছোঁয়ায় প্রতিটি পণ্য হয়ে ওঠে অনন্য—যেখানে মিশে থাকে  শ্রম, সৃজনশীলতা ও দীর্ঘদিনের অভিজ্ঞতা।',
//     quote:
//       'আমাদের প্রতিটি কাজের মাঝে আমরা আমাদের মাটি, মানুষ ও ঐতিহ্যকে বাঁচিয়ে রাখতে চাই।',
//     quoteAuthor: 'Nishitas Creation',
//     button: { text: 'আমাদের সম্পর্কে জানুন', link: '/artisans', isActive: true },
//   },

//   gallery: {
//     sectionName: 'Gallery',
//     badge: 'মুহূর্তগুলো',
//     title: 'আমাদের কাজের কিছু গল্প',
//     description: '',
//     images: [
//       { url: '/images/about/gallery-1.jpg', alt: 'Gallery 1', displayOrder: 0, isActive: true },
//       { url: '/images/about/gallery-2.jpg', alt: 'Gallery 2', displayOrder: 1, isActive: true },
//       { url: '/images/about/gallery-3.jpg', alt: 'Gallery 3', displayOrder: 2, isActive: true },
//       { url: '/images/about/gallery-4.jpg', alt: 'Gallery 4', displayOrder: 3, isActive: true },
//       { url: '/images/about/gallery-5.jpg', alt: 'Gallery 5', displayOrder: 4, isActive: true },
//       { url: '/images/about/gallery-6.jpg', alt: 'Gallery 6', displayOrder: 5, isActive: true },
//     ],
//   },

//   cta: {
//     sectionName: 'Final CTA',
//     backgroundImage: '/images/about/cta.jpg',
//     title: 'ঐতিহ্যের গল্প বাঁচুক',
//     description:
//       'আমাদের সঙ্গে আবিষ্কার করুন বাংলাদেশের নিজস্ব কারুশিল্প, নকশা ও হাতের কাজের সৌন্দর্য।',
//     primaryButton: { text: 'আমাদের সংগ্রহ দেখুন', link: '/products', isActive: true },
//   },

//   isActive: true,
// });

// // ============================================================
// // HELPERS
// // ============================================================

// const sortActive = (arr = []) =>
//   [...arr]
//     .filter((x) => x.isActive !== false)
//     .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

// const cleanImageArray = (arr = []) =>
//   sortActive(arr)
//     .filter((img) => img.url)
//     .map((img) => ({ url: img.url, alt: img.alt, displayOrder: img.displayOrder }));

// // ============================================================
// // PUBLIC — GET /api/about/page
// // ============================================================

// exports.getPublicAbout = async (req, res) => {
//   try {
//     let about = await About.findOne({ isActive: true });
//     if (!about) about = await About.create(defaultAbout());

//     const d = about.toObject();

//     res.json({
//       success: true,
//       data: {
//         hero: d.hero,
//         brandStory: {
//           ...d.brandStory,
//           images: cleanImageArray(d.brandStory?.images).slice(0, 4),
//           features: (d.brandStory?.features || []).filter((f) => f.isActive !== false),
//         },
//         journey: {
//           ...d.journey,
//           items: sortActive(d.journey?.items),
//         },
//         craftsmanship: {
//           ...d.craftsmanship,
//           cards: sortActive(d.craftsmanship?.cards),
//         },
//         artisan: d.artisan,
//         gallery: {
//           ...d.gallery,
//           images: cleanImageArray(d.gallery?.images),
//         },
//         cta: d.cta,
//       },
//     });
//   } catch (error) {
//     console.error('getPublicAbout error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — GET /api/admin/about
// // ============================================================

// exports.getAdminAbout = async (req, res) => {
//   try {
//     let about = await About.findOne();
//     if (!about) about = await About.create(defaultAbout());
//     res.json({ success: true, data: about });
//   } catch (error) {
//     console.error('getAdminAbout error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — PUT /api/admin/about
// // ============================================================

// exports.updateAbout = async (req, res) => {
//   try {
//     let about = await About.findOne();
//     if (!about) about = await About.create(defaultAbout());

//     const {
//       hero, brandStory, journey, craftsmanship, artisan, gallery, cta, isActive,
//     } = req.body;

//     if (hero)          about.hero = hero;
//     if (brandStory)    about.brandStory = brandStory;
//     if (journey)       about.journey = journey;
//     if (craftsmanship) about.craftsmanship = craftsmanship;
//     if (artisan)       about.artisan = artisan;
//     if (gallery)       about.gallery = gallery;
//     if (cta)           about.cta = cta;
//     if (isActive !== undefined) about.isActive = isActive;

//     about.updatedBy = req.user?._id || req.user?.id;
//     await about.save();

//     res.json({ success: true, data: about, message: 'About page updated' });
//   } catch (error) {
//     console.error('updateAbout error:', error);
//     if (error.name === 'ValidationError') {
//       const msgs = Object.values(error.errors).map((e) => e.message);
//       return res.status(400).json({ success: false, error: msgs.join(' ') });
//     }
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — POST /api/admin/about/reset
// // ============================================================

// exports.resetAbout = async (req, res) => {
//   try {
//     await About.deleteMany({});
//     const about = await About.create(defaultAbout());
//     res.json({ success: true, data: about, message: 'About reset to default' });
//   } catch (error) {
//     console.error('resetAbout error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };




// controllers/aboutController.js
const About = require('../models/About');

// ============================================================
// DEFAULT DATA
// ============================================================

const defaultAbout = () => ({
  hero: {
    sectionName: 'Hero',
    leftImage:    '/images/hero_teddy_left.png',
    leftImageAlt: 'Teddy bear holding a colorful gift box',
    rightImage:    '/images/hero_robot_right.png',
    rightImageAlt: 'Friendly toy robot playing with toys',
    badge:           '✨ Welcome to Our Toy World',
    title:           'Welcome to the Wonderful World of',
    highlightedText: 'Toy Mart!',
    description:     'Where little imaginations grow and big adventures begin.',
    primaryButton:   { text: 'Explore Our Toys', link: '/products', isActive: true },
  },

  ourStory: {
    sectionName:     'Our Story',
    title:           'Every Great Adventure Starts With a',
    highlightedText: 'Little Imagination.',
    description:     '',
    leftImage:       '/images/story_magic_box.jpg',
    leftImageAlt:    'A child opening a magical glowing toy box',
    imageCaption:    'Inside the Magical Toy Box',
    cards: [
      {
        title: 'Why Toy Mart Was Started',
        description: 'Toy Mart began at a kitchen table with a simple wish: to replace fleeting plastic clutter with thoughtfully crafted toys that turn everyday afternoons into unforgettable adventures.',
        displayOrder: 0, isActive: true,
      },
      {
        title: 'The Spark of Inspiration',
        description: 'Inspired by the wide-eyed gasp of a child opening a wooden toy chest, we set out to build an online toy store that feels as magical as stepping into a neighborhood storybook shop.',
        displayOrder: 1, isActive: true,
      },
      {
        title: 'Our Passion for Pure Joy',
        description: 'Every plush friend, wooden puzzle, and building set is chosen to nurture curiosity, encourage hands-on discovery, and fill homes with genuine laughter.',
        displayOrder: 2, isActive: true,
      },
      {
        title: 'Quality Toys for Every Family',
        description: 'We believe safe, durable, imagination-fueling toys should be accessible to every family—never locked behind luxury price tags.',
        displayOrder: 3, isActive: true,
      },
    ],
  },

  missionVision: {
    sectionName:     'Mission & Vision',
    badge:           '🌟 Big Dreams, Little Hands',
    title:           'More Than Just Toys, We Create',
    highlightedText: 'Little Moments of Joy.',
    mission: {
      badge:       '🚀 Our Mission',
      title:       'Sparking Curiosity Every Day',
      description: 'Making learning, creativity, and fun accessible to every child.',
      image:       '/images/mission_tower.jpg',
      imageAlt:    'Child building a colorful tower with wooden blocks',
      isActive:    true,
    },
    vision: {
      badge:       '☀️ Our Vision',
      title:       'A World Built on Playtime',
      description: 'Becoming a trusted destination for joyful childhood experiences.',
      image:       '/images/vision_playground.jpg',
      imageAlt:    'Children playing together in a pastel playground',
      isActive:    true,
    },
  },

  whyParents: {
    sectionName:     'Why Parents Love Us',
    badge:           '💚 Trusted by Families',
    title:           'Little Reasons to Love',
    highlightedText: 'Toy Mart!',
    cards: [
      { emoji: '🛡️', title: 'Quality-Checked Toys',         description: 'Child-safe, non-toxic materials tested for endless rough-and-tumble play.',     displayOrder: 0, isActive: true },
      { emoji: '💰', title: 'Affordable Prices',            description: 'Honest, everyday family pricing so magic fits every birthday and milestone.',  displayOrder: 1, isActive: true },
      { emoji: '🚚', title: 'Reliable Delivery',            description: 'Speedy, carefully packed parcels arriving right on time for big surprises.',   displayOrder: 2, isActive: true },
      { emoji: '😊', title: 'Happy Customer Experience',    description: 'Easy browsing, gift wrapping options, and hassle-free returns for parents.',   displayOrder: 3, isActive: true },
      { emoji: '🧩', title: 'Toys That Inspire Learning',   description: 'Playful picks that build motor skills, problem-solving, and creative confidence.', displayOrder: 4, isActive: true },
      { emoji: '💬', title: 'Friendly Customer Support',    description: 'Warm, helpful toy specialists ready to recommend the perfect gift.',            displayOrder: 5, isActive: true },
    ],
  },

  toyUniverse: {
    sectionName:     'Toy Universe',
    badge:           '🌈 Explore Our Toy Universe',
    title:           'A Little Something for',
    highlightedText: 'Every Little Mind!',
    rowHeader:       'Browse Top Categories',
  },

  ourPromise: {
    sectionName:     'Our Promise',
    badge:           '✅ Our Promise',
    title:           'Every Toy Carries a',
    highlightedText: 'Little Happiness.',
    description:     'When a Toy Mart box arrives on your doorstep, we want the excitement to start before the tape is even peeled. Here is our promise to every family:',
    rightImage:      '/images/promise_gift_box.jpg',
    rightImageAlt:   'Gift box opening with toys and confetti',
    items: [
      { emoji: '✅', text: 'Quality products crafted and safety-checked for lasting play', displayOrder: 0, isActive: true },
      { emoji: '💰', text: 'Honest pricing with zero hidden surprises',                    displayOrder: 1, isActive: true },
      { emoji: '🛍️', text: 'A smooth, joyful shopping experience from click to unbox',    displayOrder: 2, isActive: true },
      { emoji: '😊', text: 'Wholehearted customer satisfaction, guaranteed',               displayOrder: 3, isActive: true },
      { emoji: '🎉', text: 'Bringing happiness and wonder to every family',                displayOrder: 4, isActive: true },
    ],
  },

  community: {
    sectionName:     'Happy Community',
    badge:           '👨‍👩‍👧 Our Happy Community',
    title:           'Little Toys,',
    highlightedText: 'Big Smiles!',
    cards: [
      { emoji: '👨‍👩‍👧', count: '15000', suffix: '+', label: 'Happy Families',       displayOrder: 0, isActive: true },
      { emoji: '🧩',       count: '1200',  suffix: '+', label: 'Toy Collections',      displayOrder: 1, isActive: true },
      { emoji: '🚚',       count: '48000', suffix: '+', label: 'Successful Deliveries', displayOrder: 2, isActive: true },
    ],
  },

  finalCta: {
    sectionName:     'Final CTA',
    badge:           '🎉 Let the Fun Begin!',
    title:           'Little Toys. Big Adventures.',
    highlightedText: 'Endless Smiles!',
    description:     'Discover toys that inspire imagination, creativity, and endless happiness. Your next little adventure starts here!',
    rightImage:      '/images/cta_mascot_waving.png',
    rightImageAlt:   'Toy Mart mascot waving',
    primaryButton:   { text: 'Shop Now', link: '/products', isActive: true },
  },

  isActive: true,
});

// ============================================================
// HELPERS
// ============================================================

const sortActive = (arr = []) =>
  [...arr]
    .filter((x) => x.isActive !== false)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

const stripMeta = (arr = []) =>
  sortActive(arr).map((item) => {
    const { _id, __v, ...rest } = item.toObject ? item.toObject() : item;
    return rest;
  });

// ============================================================
// PUBLIC — GET /api/about/page
// ============================================================

exports.getPublicAbout = async (req, res) => {
  try {
    let about = await About.findOne({ isActive: true });
    if (!about) about = await About.create(defaultAbout());

    const d = about.toObject();

    res.json({
      success: true,
      data: {
        hero: d.hero,
        ourStory: {
          ...d.ourStory,
          cards: stripMeta(d.ourStory?.cards),
        },
        missionVision: d.missionVision,
        whyParents: {
          ...d.whyParents,
          cards: stripMeta(d.whyParents?.cards),
        },
        toyUniverse: d.toyUniverse,
        ourPromise: {
          ...d.ourPromise,
          items: stripMeta(d.ourPromise?.items),
        },
        community: {
          ...d.community,
          cards: stripMeta(d.community?.cards),
        },
        finalCta: d.finalCta,
      },
    });
  } catch (error) {
    console.error('getPublicAbout error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — GET /api/admin/about
// ============================================================

exports.getAdminAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) about = await About.create(defaultAbout());
    res.json({ success: true, data: about });
  } catch (error) {
    console.error('getAdminAbout error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — PUT /api/admin/about
// ============================================================

exports.updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) about = await About.create(defaultAbout());

    const {
      hero, ourStory, missionVision, whyParents,
      toyUniverse, ourPromise, community, finalCta, isActive,
    } = req.body;

    if (hero)          about.hero = hero;
    if (ourStory)      about.ourStory = ourStory;
    if (missionVision) about.missionVision = missionVision;
    if (whyParents)    about.whyParents = whyParents;
    if (toyUniverse)   about.toyUniverse = toyUniverse;
    if (ourPromise)    about.ourPromise = ourPromise;
    if (community)     about.community = community;
    if (finalCta)      about.finalCta = finalCta;
    if (isActive !== undefined) about.isActive = isActive;

    about.updatedBy = req.user?._id || req.user?.id;
    await about.save();

    res.json({ success: true, data: about, message: 'About page updated' });
  } catch (error) {
    console.error('updateAbout error:', error);
    if (error.name === 'ValidationError') {
      const msgs = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, error: msgs.join(' ') });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — POST /api/admin/about/reset
// ============================================================

exports.resetAbout = async (req, res) => {
  try {
    await About.deleteMany({});
    const about = await About.create(defaultAbout());
    res.json({ success: true, data: about, message: 'About reset to default' });
  } catch (error) {
    console.error('resetAbout error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};