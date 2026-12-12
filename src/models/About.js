
// // module.exports = mongoose.model('About', aboutSchema);

// const mongoose = require('mongoose');

// // ============================================================
// // REUSABLE
// // ============================================================

// const buttonSchema = new mongoose.Schema({
//   text: { type: String, default: '' },
//   link: { type: String, default: '' },
//   isActive: { type: Boolean, default: true },
// });

// const galleryImageSchema = new mongoose.Schema({
//   url: { type: String, default: '' },
//   alt: { type: String, default: '' },
//   displayOrder: { type: Number, default: 0 },
//   isActive: { type: Boolean, default: true },
// });

// // ============================================================
// // HERO — single image
// // ============================================================

// const heroSchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Hero' },
//   image: { type: String, default: '/images/about1.jpg' },
//   imageAlt: { type: String, default: 'Handcrafted traditional work' },

//   badge: { type: String, default: 'আমাদের গল্প' },
//   title: { type: String, default: 'ঐতিহ্যের ছোঁয়ায়' },
//   highlightedText: { type: String, default: 'হাতের ভালোবাসা' },
//   description: { type: String, default: '' },

//   primaryButton: { type: buttonSchema, default: () => ({}) },
// });

// // ============================================================
// // BRAND STORY — UP TO 4 IMAGES + features
// // ============================================================

// const storyFeatureSchema = new mongoose.Schema({
//   icon: { type: String, default: 'FaLeaf' },
//   title: { type: String, default: '' },
//   description: { type: String, default: '' },
//   isActive: { type: Boolean, default: true },
// });

// const brandStorySchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Brand Story' },

//   // ⬇ up to 4 images
//   images: { type: [galleryImageSchema], default: [] },

//   imageCaption: { type: String, default: 'আমাদের নিজস্ব কারখানা' },

//   badge: { type: String, default: 'আমাদের সম্পর্কে' },
//   title: { type: String, default: 'বিস্তৃত ঐতিহ্য,' },
//   highlightedText: { type: String, default: 'স্বপ্নে নতুন প্রজন্ম' },
//   description: { type: String, default: '' },

//   features: { type: [storyFeatureSchema], default: [] },
// });

// // ============================================================
// // JOURNEY — timeline items
// // ============================================================

// const journeyItemSchema = new mongoose.Schema({
//   year: { type: String, default: '' },
//   title: { type: String, default: '' },
//   text: { type: String, default: '' },
//   image: { type: String, default: '' },
//   displayOrder: { type: Number, default: 0 },
//   isActive: { type: Boolean, default: true },
// });

// const journeySchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Journey' },
//   badge: { type: String, default: 'আমাদের যাত্রা' },
//   title: { type: String, default: 'শুরু থেকে' },
//   highlightedText: { type: String, default: 'আজ পর্যন্ত' },
//   description: { type: String, default: '' },
//   items: { type: [journeyItemSchema], default: [] },
// });

// // ============================================================
// // CRAFTSMANSHIP — cards
// // ============================================================

// const craftCardSchema = new mongoose.Schema({
//   title: { type: String, default: '' },
//   subtitle: { type: String, default: '' },
//   image: { type: String, default: '' },
//   displayOrder: { type: Number, default: 0 },
//   isActive: { type: Boolean, default: true },
// });

// const craftsmanshipSchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Craftsmanship' },
//   badge: { type: String, default: 'আমাদের কারুশিল্প' },
//   title: { type: String, default: 'যত্নে তৈরি,' },
//   highlightedText: { type: String, default: 'ঐতিহ্যের হাত ধরে' },
//   description: { type: String, default: '' },
//   button: { type: buttonSchema, default: () => ({}) },
//   cards: { type: [craftCardSchema], default: [] },
// });

// // ============================================================
// // ARTISAN — single image + quote
// // ============================================================

// const artisanSchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Artisan' },
//   image: { type: String, default: '/images/about/family.jpg' },
//   imageAlt: { type: String, default: 'Our artisan team' },

//   badge: { type: String, default: 'আমাদের কারিগর' },
//   title: { type: String, default: 'কারিগরের হাতে' },
//   highlightedText: { type: String, default: 'আমাদের গল্প' },
//   description: { type: String, default: '' },

//   quote: { type: String, default: '' },
//   quoteAuthor: { type: String, default: '' },
//   button: { type: buttonSchema, default: () => ({}) },
// });

// // ============================================================
// // GALLERY — unlimited images
// // ============================================================

// const gallerySchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Gallery' },
//   badge: { type: String, default: 'মুহূর্তগুলো' },
//   title: { type: String, default: 'আমাদের কাজের কিছু গল্প' },
//   description: { type: String, default: '' },
//   images: { type: [galleryImageSchema], default: [] },
// });

// // ============================================================
// // CTA — single background image
// // ============================================================

// const ctaSchema = new mongoose.Schema({
//   sectionName: { type: String, default: 'Final CTA' },
//   backgroundImage: { type: String, default: '/images/about/cta.jpg' },
//   title: { type: String, default: 'ঐতিহ্যের গল্প বাঁচুক' },
//   description: { type: String, default: '' },
//   primaryButton: { type: buttonSchema, default: () => ({}) },
// });

// // ============================================================
// // MAIN
// // ============================================================

// const aboutSchema = new mongoose.Schema({
//   hero:          { type: heroSchema,          default: () => ({}) },
//   brandStory:    { type: brandStorySchema,    default: () => ({}) },
//   journey:       { type: journeySchema,       default: () => ({}) },
//   craftsmanship: { type: craftsmanshipSchema, default: () => ({}) },
//   artisan:       { type: artisanSchema,       default: () => ({}) },
//   gallery:       { type: gallerySchema,       default: () => ({}) },
//   cta:           { type: ctaSchema,           default: () => ({}) },

//   isActive:  { type: Boolean, default: true },
//   updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
// }, { timestamps: true });

// aboutSchema.index({ isActive: 1 });
// aboutSchema.index({ updatedAt: -1 });

// module.exports = mongoose.model('About', aboutSchema);



// models/About.js
const mongoose = require('mongoose');

// ============================================================
// REUSABLE
// ============================================================

const buttonSchema = new mongoose.Schema({
  text: { type: String, default: '' },
  link: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
}, { _id: false });

// ============================================================
// HERO — two images + text + button
// ============================================================

const heroSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Hero' },

  leftImage:    { type: String, default: '/images/hero_teddy_left.png' },
  leftImageAlt: { type: String, default: 'Teddy bear holding a colorful gift box' },

  rightImage:    { type: String, default: '/images/hero_robot_right.png' },
  rightImageAlt: { type: String, default: 'Friendly toy robot playing with toys' },

  badge:           { type: String, default: '✨ Welcome to Our Toy World' },
  title:           { type: String, default: 'Welcome to the Wonderful World of' },
  highlightedText: { type: String, default: 'Toy Mart!' },
  description:     { type: String, default: 'Where little imaginations grow and big adventures begin.' },

  primaryButton: { type: buttonSchema, default: () => ({ text: 'Explore Our Toys', link: '/products', isActive: true }) },
}, { _id: false });

// ============================================================
// OUR STORY — left image + up to 4 cards
// ============================================================

const storyCardSchema = new mongoose.Schema({
  title:       { type: String, default: '' },
  description: { type: String, default: '' },
  displayOrder:{ type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { _id: false });

const ourStorySchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Our Story' },

  title:           { type: String, default: 'Every Great Adventure Starts With a' },
  highlightedText: { type: String, default: 'Little Imagination.' },
  description:     { type: String, default: '' },

  leftImage:    { type: String, default: '/images/story_magic_box.jpg' },
  leftImageAlt: { type: String, default: 'A child opening a magical glowing toy box' },
  imageCaption: { type: String, default: 'Inside the Magical Toy Box' },

  cards: { type: [storyCardSchema], default: [] },
}, { _id: false });

// ============================================================
// MISSION & VISION — 2 cards
// ============================================================

const mvCardSchema = new mongoose.Schema({
  badge:       { type: String, default: '' },
  title:       { type: String, default: '' },
  description: { type: String, default: '' },
  image:       { type: String, default: '' },
  imageAlt:    { type: String, default: '' },
  isActive:    { type: Boolean, default: true },
}, { _id: false });

const missionVisionSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Mission & Vision' },

  badge:           { type: String, default: '🌟 Big Dreams, Little Hands' },
  title:           { type: String, default: 'More Than Just Toys, We Create' },
  highlightedText: { type: String, default: 'Little Moments of Joy.' },

  mission: { type: mvCardSchema, default: () => ({}) },
  vision:  { type: mvCardSchema, default: () => ({}) },
}, { _id: false });

// ============================================================
// WHY PARENTS LOVE US — up to 6 cards
// ============================================================

const whyParentCardSchema = new mongoose.Schema({
  emoji:       { type: String, default: '' },
  title:       { type: String, default: '' },
  description: { type: String, default: '' },
  displayOrder:{ type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { _id: false });

const whyParentsSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Why Parents Love Us' },

  badge:           { type: String, default: '💚 Trusted by Families' },
  title:           { type: String, default: 'Little Reasons to Love' },
  highlightedText: { type: String, default: 'Toy Mart!' },

  cards: { type: [whyParentCardSchema], default: [] },
}, { _id: false });

// ============================================================
// TOY UNIVERSE — header text only (categories are dynamic)
// ============================================================

const toyUniverseSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Toy Universe' },

  badge:           { type: String, default: '🌈 Explore Our Toy Universe' },
  title:           { type: String, default: 'A Little Something for' },
  highlightedText: { type: String, default: 'Every Little Mind!' },
  rowHeader:       { type: String, default: 'Browse Top Categories' },
}, { _id: false });

// ============================================================
// OUR PROMISE — right image + list items
// ============================================================

const promiseItemSchema = new mongoose.Schema({
  emoji:       { type: String, default: '' },
  text:        { type: String, default: '' },
  displayOrder:{ type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { _id: false });

const ourPromiseSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Our Promise' },

  badge:           { type: String, default: '✅ Our Promise' },
  title:           { type: String, default: 'Every Toy Carries a' },
  highlightedText: { type: String, default: 'Little Happiness.' },
  description:     { type: String, default: 'When a Toy Mart box arrives on your doorstep, we want the excitement to start before the tape is even peeled. Here is our promise to every family:' },

  rightImage:    { type: String, default: '/images/promise_gift_box.jpg' },
  rightImageAlt: { type: String, default: 'Gift box opening with toys and confetti' },

  items: { type: [promiseItemSchema], default: [] },
}, { _id: false });

// ============================================================
// HAPPY COMMUNITY — stat cards
// ============================================================

const communityCardSchema = new mongoose.Schema({
  emoji:        { type: String, default: '' },
  count:        { type: String, default: '' },
  suffix:       { type: String, default: '+' },
  label:        { type: String, default: '' },
  displayOrder: { type: Number, default: 0 },
  isActive:     { type: Boolean, default: true },
}, { _id: false });

const communitySchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Happy Community' },

  badge:           { type: String, default: '👨‍👩‍👧 Our Happy Community' },
  title:           { type: String, default: 'Little Toys,' },
  highlightedText: { type: String, default: 'Big Smiles!' },

  cards: { type: [communityCardSchema], default: [] },
}, { _id: false });

// ============================================================
// FINAL CTA — right image + button
// ============================================================

const finalCtaSchema = new mongoose.Schema({
  sectionName: { type: String, default: 'Final CTA' },

  badge:           { type: String, default: '🎉 Let the Fun Begin!' },
  title:           { type: String, default: 'Little Toys. Big Adventures.' },
  highlightedText: { type: String, default: 'Endless Smiles!' },
  description:     { type: String, default: 'Discover toys that inspire imagination, creativity, and endless happiness. Your next little adventure starts here!' },

  rightImage:    { type: String, default: '/images/cta_mascot_waving.png' },
  rightImageAlt: { type: String, default: 'Toy Mart mascot waving' },

  primaryButton: { type: buttonSchema, default: () => ({ text: 'Shop Now', link: '/products', isActive: true }) },
}, { _id: false });

// ============================================================
// MAIN
// ============================================================

const aboutSchema = new mongoose.Schema({
  hero:          { type: heroSchema,          default: () => ({}) },
  ourStory:      { type: ourStorySchema,      default: () => ({}) },
  missionVision: { type: missionVisionSchema, default: () => ({}) },
  whyParents:    { type: whyParentsSchema,    default: () => ({}) },
  toyUniverse:   { type: toyUniverseSchema,   default: () => ({}) },
  ourPromise:    { type: ourPromiseSchema,    default: () => ({}) },
  community:     { type: communitySchema,     default: () => ({}) },
  finalCta:      { type: finalCtaSchema,      default: () => ({}) },

  isActive:  { type: Boolean, default: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

aboutSchema.index({ isActive: 1 });
aboutSchema.index({ updatedAt: -1 });

module.exports = mongoose.model('About', aboutSchema);