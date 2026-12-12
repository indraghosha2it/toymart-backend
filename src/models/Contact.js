

// const mongoose = require('mongoose');

// // ============================================================
// // SUB SCHEMAS
// // ============================================================

// const quickContactSchema = new mongoose.Schema({
//   icon: {
//     type: String,
//     enum: ['FaWhatsapp', 'FaPhone', 'FaEnvelope', 'FaMapMarkerAlt', 'FaClock'],
//     default: 'FaPhone',
//   },
//   label: { type: String, required: true, trim: true },
//   value: { type: String, required: true, trim: true },
//   link:  { type: String, required: true, trim: true },
//   description: { type: String, default: '' },
//   isActive: { type: Boolean, default: true },
//   displayOrder: { type: Number, default: 0 },
// });

// const socialLinkSchema = new mongoose.Schema({
//   platform: {
//     type: String,
//     enum: [
//       'facebook','instagram','x','linkedin','youtube','tiktok',
//       'pinterest','snapchat','telegram','threads','github','viber','messenger',
//     ],
//     required: true,
//   },
//   url:  { type: String, required: true, trim: true },
//   icon: {
//     type: String,
//     enum: [
//       'FaFacebookF','FaInstagram','FaTwitter','FaLinkedinIn','FaYoutube',
//       'FaTiktok','FaPinterest','FaSnapchat','FaTelegram','FaGithub',
//       'FaViber','FaFacebookMessenger',
//     ],
//     default: 'FaFacebookF',
//   },
//   color: { type: String, default: 'hover:bg-[#1877F2]' },
//   isActive: { type: Boolean, default: true },
//   displayOrder: { type: Number, default: 0 },
// });

// const featureSchema = new mongoose.Schema({
//   icon: {
//     type: String,
//     enum: ['CheckCircle', 'Shield', 'Truck', 'Headphones', 'Clock', 'Star'],
//     default: 'CheckCircle',
//   },
//   title:       { type: String, required: true, trim: true },
//   description: { type: String, required: true, trim: true },
// });

// const statItemSchema = new mongoose.Schema({
//   icon: {
//     type: String,
//     enum: ['FaUsers','FaStar','FaAward','FaClock','FaBolt','FaShieldAlt','FaTruck','FaHeadset','FaHeart','FaGem'],
//     default: 'FaUsers',
//   },
//   value: { type: String, required: true, trim: true },
//   label: { type: String, required: true, trim: true },
//   isActive: { type: Boolean, default: true },
//   displayOrder: { type: Number, default: 0 },
// });

// // ============================================================
// // MAIN
// // ============================================================

// const contactSchema = new mongoose.Schema(
//   {
//     // Hero
//     hero: {
//       bgImage:       { type: String, default: '/images/contact-hero.jpg' },
//       badge:         { type: String, default: 'Get In Touch' },
//       title:         { type: String, default: "We'd Love to" },
//       highlightText: { type: String, default: 'Hear From You' },
//       description: {
//         type: String,
//         default:
//           "Have questions about our handcrafted clothing, orders, or anything else? We're here to help and respond within 24 hours.",
//       },
//     },

//     // Quick Contact Cards
//     quickContacts: [quickContactSchema],

//     // Left / Right side (we'll keep "leftSide" as the canonical one)
//     leftSide: {
//       badge:  { type: String, default: "Nishita's Collection" },
//       title:  { type: String, default: "Let's Connect" },
//       subtitle: { type: String, default: '& Craft Something Beautiful' },
//       description: {
//         type: String,
//         default:
//           'Whether you have questions about a product, need assistance with an order, or just want some styling advice — our team is ready to help.',
//       },
//       quickContactTitle: { type: String, default: 'Quick Contact' },
//       socialTitle:       { type: String, default: 'Follow Us' },
//       features: [featureSchema],
//     },

//     // Social
//     socialLinks: [socialLinkSchema],

//     // Map
//     map: {
//       title: { type: String, default: 'Find Us' },
//       embedCode: {
//         type: String,
//         default:
//           'https://www.google.com/maps?q=Motijheel,Dhaka&output=embed',
//       },
//     },

//     // CTA — includes background image
//     cta: {
//       bgImage: {
//         type: String,
//         default: '/images/cta-bg.jpg',
//       },
//       badge:       { type: String, default: 'Still Have Questions?' },
//       title:       { type: String, default: "We're Here to Help" },
//       description: {
//         type: String,
//         default:
//           'Our team is ready to assist you with anything — from sizing to styling.',
//       },
//       buttonText:            { type: String, default: 'Call Now' },
//       buttonLink:            { type: String, default: 'tel:+8801XXXXXXXXX' },
//       secondaryButtonText:   { type: String, default: 'Browse Collection' },
//       secondaryButtonLink:   { type: String, default: '/products' },
//     },

//     // Form copy
//     form: {
//       title:          { type: String, default: "We'd Love to Hear From You" },
//       description:    { type: String, default: "Fill in the form and we'll get back to you within 24 hours" },
//       successMessage: { type: String, default: "Thank you! We'll get back to you within 24 hours." },
//     },

//     isActive:  { type: Boolean, default: true },
//     updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//   },
//   { timestamps: true },
// );

// contactSchema.index({ isActive: 1 });
// contactSchema.index({ updatedAt: -1 });

// module.exports = mongoose.model('Contact', contactSchema);



const mongoose = require('mongoose');

// ============================================================
// SUB SCHEMAS
// ============================================================

const quickContactSchema = new mongoose.Schema({
  icon: {
    type: String,
    enum: ['FaWhatsapp', 'FaPhone', 'FaEnvelope', 'FaMapMarkerAlt', 'FaClock'],
    default: 'FaPhone',
  },
  label:       { type: String, required: true, trim: true },
  value:       { type: String, required: true, trim: true },
  link:        { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  isActive:    { type: Boolean, default: true },
  displayOrder:{ type: Number,  default: 0 },
});

const socialLinkSchema = new mongoose.Schema({
  platform: {
    type: String,
    enum: [
      'facebook','instagram','x','linkedin','youtube','tiktok',
      'pinterest','snapchat','telegram','threads','github','viber','messenger',
    ],
    required: true,
  },
  url: { type: String, required: true, trim: true },
  icon: {
    type: String,
    enum: [
      'FaFacebookF','FaInstagram','FaTwitter','FaLinkedinIn','FaYoutube',
      'FaTiktok','FaPinterest','FaSnapchat','FaTelegram','FaGithub',
      'FaViber','FaFacebookMessenger',
    ],
    default: 'FaFacebookF',
  },
  color:        { type: String, default: 'hover:bg-[#1877F2]' },
  isActive:     { type: Boolean, default: true },
  displayOrder: { type: Number,  default: 0 },
});

const featureSchema = new mongoose.Schema({
  icon: {
    type: String,
    enum: ['CheckCircle', 'Shield', 'Truck', 'Headphones', 'Clock', 'Star'],
    default: 'CheckCircle',
  },
  title:       { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
});

const statItemSchema = new mongoose.Schema({
  icon: {
    type: String,
    enum: ['FaUsers','FaStar','FaAward','FaClock','FaBolt','FaShieldAlt','FaTruck','FaHeadset','FaHeart','FaGem'],
    default: 'FaUsers',
  },
  value:        { type: String, required: true, trim: true },
  label:        { type: String, required: true, trim: true },
  isActive:     { type: Boolean, default: true },
  displayOrder: { type: Number,  default: 0 },
});

// ============================================================
// NEW: FAQ sub-schema
// ============================================================
const faqSchema = new mongoose.Schema({
  icon: {
    type: String,
    enum: [
      'FaTruck','FaBoxOpen','FaCreditCard','FaUndoAlt',
      'FaShieldAlt','FaBoxes','FaQuestionCircle',
    ],
    default: 'FaQuestionCircle',
  },
  color: {
    // matches frontend accent tokens
    type: String,
    enum: ['peach','mint','sunny'],
    default: 'peach',
  },
  q: { type: String, required: true, trim: true },
  a: { type: String, required: true, trim: true },
});

// ============================================================
// MAIN SCHEMA
// ============================================================
const contactSchema = new mongoose.Schema(
  {
    // --------------------------------------------------------
    // HERO — new frontend uses right-side image (no bg image)
    // --------------------------------------------------------
    hero: {
      // Keep bgImage for backward compat (not used by new frontend)
      bgImage:       { type: String, default: '' },
      // NEW: right-side image (teddy / illustration)
      rightImage:    { type: String, default: '/images/contact-hero.jpg' },

      badge:         { type: String, default: "We're here to help!" },
      title:         { type: String, default: "Let's Talk," },
      highlightText: { type: String, default: "Let's Play!" },
      description: {
        type: String,
        default:
          "Have a question about your little one's favorite toy? Need help with an order? We're always just a message away!",
      },

      // Hero buttons
      primaryButtonText:   { type: String, default: 'Contact Us' },
      primaryButtonLink:   { type: String, default: '#contact-form' },
      secondaryButtonText: { type: String, default: 'Explore Toys' },
      secondaryButtonLink: { type: String, default: '/products' },

      // Hero trust chips
      trustBadge1: { type: String, default: 'Parent-Trusted' },
      trustBadge2: { type: String, default: 'Bangladesh-Wide Delivery' },
    },

    // --------------------------------------------------------
    // CONTACT INFO — right-side cards on form section
    // --------------------------------------------------------
    contactInfo: {
      address: {
        type: String,
        default: 'Mirpur DOHS, Dhaka, Bangladesh',
      },
      phone:  { type: String, default: '01747-708644' },
      email:  { type: String, default: 'support@toymart.com' },
      hours:  { type: String, default: 'Always Open • 24/7 Online Ordering' },
    },

    // --------------------------------------------------------
    // LEGACY (kept for backward-compat)
    // --------------------------------------------------------
    quickContacts: [quickContactSchema],

    leftSide: {
      badge:  { type: String, default: '' },
      title:  { type: String, default: '' },
      subtitle: { type: String, default: '' },
      description: { type: String, default: '' },
      quickContactTitle: { type: String, default: 'Quick Contact' },
      socialTitle:       { type: String, default: 'Follow Us' },
      features: [featureSchema],
    },

    // --------------------------------------------------------
    // SOCIAL
    // --------------------------------------------------------
    socialLinks: [socialLinkSchema],

    // --------------------------------------------------------
    // MAP
    // --------------------------------------------------------
    map: {
      title: { type: String, default: 'Find Us' },
      embedCode: {
        type: String,
        default:
          'https://www.google.com/maps?q=Motijheel,Dhaka&output=embed',
      },
    },

    // --------------------------------------------------------
    // NEW: FAQs (unlimited)
    // --------------------------------------------------------
    faqs: {
      type: [faqSchema],
      default: [
        {
          icon: 'FaTruck',
          color: 'peach',
          q: 'How long does delivery take?',
          a: 'Inside Dhaka, most orders are delivered within 24 to 48 hours. Nationwide deliveries across Bangladesh typically arrive in 3 to 5 business days.',
        },
        {
          icon: 'FaBoxOpen',
          color: 'mint',
          q: 'How can I track my order?',
          a: 'Once your toy parcel ships, we send an SMS and email with your Order ID and live courier tracking link. You can also message us above with your Order ID.',
        },
        {
          icon: 'FaCreditCard',
          color: 'sunny',
          q: 'What payment methods do you accept?',
          a: 'We accept Cash on Delivery (COD), bKash, Nagad, Rocket, and Visa/Mastercard debit or credit cards through our secure checkout.',
        },
      ],
    },

    // --------------------------------------------------------
    // CTA — updated field names + no bg image
    // --------------------------------------------------------
    cta: {
      // Keep bgImage for backward compat
      bgImage: { type: String, default: '' },

      badge:       { type: String, default: "Let's make playtime magical" },
      title:       { type: String, default: 'Let the Fun Begin!' },
      description: {
        type: String,
        default:
          'Discover amazing toys, create beautiful memories and bring endless smiles to your little ones — one joyful box at a time.',
      },

      // New field names (matching frontend)
      primaryButtonText:   { type: String, default: 'Explore Our Toys' },
      primaryButtonLink:   { type: String, default: '/products' },
      secondaryButtonText: { type: String, default: 'Talk to Us' },
      secondaryButtonLink: { type: String, default: '#contact-form' },

      // Legacy aliases (still readable in old data)
      buttonText:          { type: String, default: '' },
      buttonLink:          { type: String, default: '' },
    },

    // --------------------------------------------------------
    // FORM COPY
    // --------------------------------------------------------
    form: {
      title:          { type: String, default: "We'd Love to Hear From You!" },
      description:    { type: String, default: "Fill in the form and we'll get back to you within 24 hours." },
      successMessage: { type: String, default: "Thank you! We'll get back to you within 24 hours." },
    },

    isActive:  { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, strict: false } // strict:false keeps unknown legacy fields intact
);

contactSchema.index({ isActive: 1 });
contactSchema.index({ updatedAt: -1 });

module.exports = mongoose.model('Contact', contactSchema);