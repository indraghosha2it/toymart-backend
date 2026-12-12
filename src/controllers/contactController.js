
// const Contact = require('../models/Contact');
// const { sendContactFormEmails } = require('../utils/contactEmailService');

// // ============================================================
// // HELPERS
// // ============================================================

// const sortActive = (arr = []) =>
//   [...arr]
//     .filter((x) => x.isActive !== false)
//     .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

// // ============================================================
// // DEFAULT DATA — Nishita's Collection branding
// // ============================================================

// const defaultContact = () => ({
//   hero: {
//     bgImage: '/images/contact-hero.jpg',
//     badge: 'Get In Touch',
//     title: "We'd Love to",
//     highlightText: 'Hear From You',
//     description:
//       "Have questions about our handcrafted clothing, orders, or anything else? We're here to help and respond within 24 hours.",
//   },

//   quickContacts: [
//     {
//       icon: 'FaMapMarkerAlt',
//       label: 'Our Location',
//       value: 'Rayerbag, kodomtoli, Jatrabari, Dhaka',
//       link: 'https://www.google.com/maps/place/Rayerbag+Complex+Super+market/@23.6990572,90.4549504,17z/data=!4m10!1m2!2m1!1sshop+address+-+shop+no-+153+154+(+2nd+floor)+rayerbag+complex+supermarket+rayerbag+kodomtoli+jatrabari+dhaka.+(+landmark+-+near+rayerbag+over+bridge)+dhaka+bangladesh+01747-708644!3m6!1s0x3755b700351120e3:0xa4d66033b870a2ca!8m2!3d23.6986778!4d90.4574896!15sCrMBc2hvcCBhZGRyZXNzIC0gc2hvcCBuby0gMTUzIDE1NCAoIDJuZCBmbG9vcikgcmF5ZXJiYWcgY29tcGxleCBzdXBlcm1hcmtldCByYXllcmJhZyBrb2RvbXRvbGkgamF0cmFiYXJpIGRoYWthLiAoIGxhbmRtYXJrIC0gbmVhciByYXllcmJhZyBvdmVyIGJyaWRnZSkgZGhha2EgYmFuZ2xhZGVzaCAwMTc0Ny03MDg2NDRaqgEipwFzaG9wIGFkZHJlc3Mgc2hvcCBubyAxNTMgMTU0IDJuZCBmbG9vciByYXllcmJhZyBjb21wbGV4IHN1cGVybWFya2V0IHJheWVyYmFnIGtvZG9tdG9saSBqYXRyYWJhcmkgZGhha2EgbGFuZG1hcmsgbmVhciByYXllcmJhZyBvdmVyIGJyaWRnZSBkaGFrYSBiYW5nbGFkZXNoIDAxNzQ3IDcwODY0NJIBDXBlcmZ1bWVfc3RvcmWaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMnBTYzA5R2JGbE1WVnBQWWtkT1lWSkViR3hqTW1SWFZFWTVNMlF3UlJBQuABAPoBBAhCEB0!16s%2Fg%2F11mm08xgq9?entry=ttu&g_ep=EgoyMDI2MDkyMC4wIKXMDSoASAFQAw%3D%3D',
//       description:
//         'Visit our flagship outlet to explore our latest handcrafted collection in person.',
//       displayOrder: 0,
//       isActive: true,
//     },
//    {
//   icon: 'FaEnvelope',
//   label: 'Email Address',
//   value: 'hello@nishitascollection.com',
//   link: 'https://mail.google.com/mail/?view=cm&fs=1&to=hello@nishitascollection.com',
//   description:
//     "Drop us a line and we'll get back to you within 24 hours.",
//   displayOrder: 1,
//   isActive: true,
// },
//     {
//       icon: 'FaPhone',
//       label: 'Call Us Now',
//       value: '+880 1747708644',
//       link: 'tel:+8801747708644',
//       description:
//         'Our customer care team is available 24/7. Call us anytime',
//       displayOrder: 2,
//       isActive: true,
//     },
//   ],

//   leftSide: {
//     badge: "Nishita's Collection",
//     title: "Let's Connect",
//     subtitle: '& Craft Something Beautiful',
//     description:
//       'Whether you have questions about a product, need assistance with an order, or just want some styling advice — our team is ready to help.',
//     quickContactTitle: 'Quick Contact',
//     socialTitle: 'Follow Us',
//     features: [
//       { icon: 'CheckCircle', title: 'Quick Response', description: 'We reply within 24 hours' },
//       { icon: 'Shield',      title: 'Expert Advice',  description: 'Guidance from our styling team' },
//       { icon: 'Truck',       title: 'Order Support',  description: 'Track and manage your orders' },
//     ],
//   },

//   socialLinks: [
//     { platform: 'facebook',  url: 'https://www.facebook.com/NishitasCreation/', icon: 'FaFacebookF', color: 'hover:bg-[#1877F2]', displayOrder: 0, isActive: true },
//     { platform: 'instagram', url: 'https://www.instagram.com/nishitascreation/', icon: 'FaInstagram', color: 'hover:bg-[#E4405F]', displayOrder: 1, isActive: true },
//     { platform: 'youtube',   url: 'https://www.youtube.com/@NishitaPaulsLifestyle', icon: 'FaYoutube',   color: 'hover:bg-[#FF0000]', displayOrder: 2, isActive: true },
//     { platform: 'pinterest', url: '#', icon: 'FaPinterest', color: 'hover:bg-[#BD081C]', displayOrder: 3, isActive: true },
//     { platform: 'tiktok',    url: '#', icon: 'FaTiktok',    color: 'hover:bg-[#000000]', displayOrder: 4, isActive: true },
//   ],

//   map: {
//     title: 'Find Us',
//     embedCode: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3653.3537787265323!2d90.45495042396816!3d23.699057190748086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b700351120e3%3A0xa4d66033b870a2ca!2sRayerbag%20Complex%20Super%20market!5e0!3m2!1sen!2sbd!4v1790056051343!5m2!1sen!2sbd" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin',
//   },

//   cta: {
//     bgImage: '/images/cta-bg.jpg',
//     badge: 'Still Have Questions?',
//     title: "We're Here to Help",
//     description:
//       'Our team is ready to assist you with anything — from sizing to styling.',
//     buttonText: 'Call Now',
//     buttonLink: 'tel:+8801747708644',
//     secondaryButtonText: 'Browse Collection',
//     secondaryButtonLink: '/products',
//   },

//   form: {
//     title: "We'd Love to Hear From You",
//     description: "Fill in the form and we'll get back to you within 24 hours",
//     successMessage: "Thank you! We'll get back to you within 24 hours.",
//   },

//   isActive: true,
// });

// // ============================================================
// // PUBLIC — GET /api/contact
// // ============================================================

// exports.getPublicContact = async (req, res) => {
//   try {
//     let contact = await Contact.findOne({ isActive: true });
//     if (!contact) contact = await Contact.create(defaultContact());

//     res.json({
//       success: true,
//       data: {
//         hero: contact.hero || {},
//         quickContacts: sortActive(contact.quickContacts),
//         leftSide: contact.leftSide || {},
//         socialLinks: sortActive(contact.socialLinks),
//         map: contact.map || {},
//         cta: contact.cta || {},
//         form: contact.form || {},
//       },
//     });
//   } catch (error) {
//     console.error('getPublicContact error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — GET /api/contact/admin
// // ============================================================

// exports.getAdminContact = async (req, res) => {
//   try {
//     let contact = await Contact.findOne();
//     if (!contact) contact = await Contact.create(defaultContact());
//     res.json({ success: true, data: contact });
//   } catch (error) {
//     console.error('getAdminContact error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — PUT /api/contact/admin
// // ============================================================

// exports.updateContact = async (req, res) => {
//   try {
//     let contact = await Contact.findOne();
//     if (!contact) contact = await Contact.create(defaultContact());

//     const {
//       hero, quickContacts, leftSide, socialLinks, map, cta, form, isActive,
//     } = req.body;

//     if (hero)          contact.hero = hero;
//     if (leftSide)      contact.leftSide = leftSide;
//     if (map)           contact.map = map;
//     if (cta)           contact.cta = cta;
//     if (form)          contact.form = form;
//     if (isActive !== undefined) contact.isActive = isActive;

//     if (Array.isArray(quickContacts)) {
//       contact.quickContacts = quickContacts.map((item, i) => ({
//         ...item,
//         displayOrder: item.displayOrder ?? i,
//       }));
//     }

//     if (Array.isArray(socialLinks)) {
//       contact.socialLinks = socialLinks.map((item, i) => ({
//         ...item,
//         displayOrder: item.displayOrder ?? i,
//       }));
//     }

//     contact.updatedBy = req.user?._id || req.user?.id;
//     await contact.save();

//     res.json({ success: true, data: contact, message: 'Contact page updated' });
//   } catch (error) {
//     console.error('updateContact error:', error);
//     if (error.name === 'ValidationError') {
//       const msgs = Object.values(error.errors).map((e) => e.message);
//       return res.status(400).json({ success: false, error: msgs.join(' ') });
//     }
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — POST /api/contact/admin/reset
// // ============================================================

// exports.resetContact = async (req, res) => {
//   try {
//     await Contact.deleteMany({});
//     const contact = await Contact.create(defaultContact());
//     res.json({ success: true, data: contact, message: 'Contact reset to default' });
//   } catch (error) {
//     console.error('resetContact error:', error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // ADMIN — GET raw data
// // ============================================================

// exports.getRawData = async (req, res) => {
//   try {
//     const contact = await Contact.findOne().lean();
//     if (!contact) return res.status(404).json({ success: false, error: 'No contact data' });
//     res.json({ success: true, data: contact });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // ============================================================
// // PUBLIC — POST /api/contact (form submit)
// // ============================================================

// exports.submitContactForm = async (req, res) => {
//   try {
//     const { name, email, phone, subject, message } = req.body;

//     if (!name || !email || !phone || !message) {
//       return res.status(400).json({ success: false, error: 'Please fill in all required fields' });
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return res.status(400).json({ success: false, error: 'Please provide a valid email address' });
//     }

//     console.log('📧 New Contact Form Submission:');
//     console.log(`  Name: ${name}`);
//     console.log(`  Email: ${email}`);
//     console.log(`  Phone: ${phone}`);
//     console.log(`  Subject: ${subject || 'General Inquiry'}`);
//     console.log(`  Message: ${message}`);

//     const emailResult = await sendContactFormEmails({
//       name, email, phone,
//       subject: subject || 'General Inquiry',
//       message,
//     });

//     if (!emailResult.success) {
//       console.error('❌ Email sending failed:', emailResult.error);
//     }

//     res.json({
//       success: true,
//       message: 'Thank you for your message! We will get back to you within 24 hours.',
//     });
//   } catch (error) {
//     console.error('submitContactForm error:', error);
//     res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
//   }
// };




const Contact = require('../models/Contact');
const { sendContactFormEmails } = require('../utils/contactEmailService');

// ============================================================
// HELPERS
// ============================================================

const sortActive = (arr = []) =>
  [...arr]
    .filter((x) => x.isActive !== false)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

// ============================================================
// DEFAULT DATA — ToyMart branding
// ============================================================

const defaultContact = () => ({
  hero: {
    bgImage: '',
    rightImage: '/images/contact-hero.jpg',
    badge: "We're here to help!",
    title: "Let's Talk,",
    highlightText: "Let's Play!",
    description:
      "Have a question about your little one's favorite toy? Need help with an order? We're always just a message away!",
    primaryButtonText: 'Contact Us',
    primaryButtonLink: '#contact-form',
    secondaryButtonText: 'Explore Toys',
    secondaryButtonLink: '/products',
    trustBadge1: 'Parent-Trusted',
    trustBadge2: 'Bangladesh-Wide Delivery',
  },

  contactInfo: {
    address: 'Mirpur DOHS, Dhaka, Bangladesh',
    phone: '01747-708644',
    email: 'support@toymart.com',
    hours: 'Always Open • 24/7 Online Ordering',
  },

  // Legacy fields (still return for old pages)
  quickContacts: [],
  leftSide: {
    badge: '',
    title: '',
    subtitle: '',
    description: '',
    quickContactTitle: 'Quick Contact',
    socialTitle: 'Follow Us',
    features: [],
  },

  socialLinks: [
    { platform: 'facebook',  url: '#', icon: 'FaFacebookF', color: 'hover:bg-[#1877F2]', displayOrder: 0, isActive: true },
    { platform: 'instagram', url: '#', icon: 'FaInstagram', color: 'hover:bg-[#E4405F]', displayOrder: 1, isActive: true },
    { platform: 'youtube',   url: '#', icon: 'FaYoutube',   color: 'hover:bg-[#FF0000]', displayOrder: 2, isActive: true },
  ],

  map: {
    title: 'Find Us',
    embedCode:
      'https://www.google.com/maps?q=Motijheel,Dhaka&output=embed',
  },

  faqs: [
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
    {
      icon: 'FaUndoAlt',
      color: 'peach',
      q: 'Can I return or exchange a toy?',
      a: 'Yes! Unused toys in their original, unopened packaging can be returned or exchanged within 7 days of delivery. Just reach out with your Order ID.',
    },
    {
      icon: 'FaShieldAlt',
      color: 'mint',
      q: 'What if my toy arrives damaged?',
      a: "We'll make it right immediately! Share a quick photo of the damaged item via our contact form or phone within 48 hours and we'll send a free replacement or full refund.",
    },
    {
      icon: 'FaBoxes',
      color: 'sunny',
      q: 'How can I check product availability?',
      a: "Live stock status appears on every toy's product page. If a favorite item is out of stock or you need bulk birthday gifts, select \"Product Information\" in the form!",
    },
  ],

  cta: {
    bgImage: '',
    badge: "Let's make playtime magical",
    title: 'Let the Fun Begin!',
    description:
      'Discover amazing toys, create beautiful memories and bring endless smiles to your little ones — one joyful box at a time.',
    primaryButtonText: 'Explore Our Toys',
    primaryButtonLink: '/products',
    secondaryButtonText: 'Talk to Us',
    secondaryButtonLink: '#contact-form',
    buttonText: '',
    buttonLink: '',
  },

  form: {
    title: "We'd Love to Hear From You!",
    description: "Fill in the form and we'll get back to you within 24 hours.",
    successMessage: "Thank you! We'll get back to you within 24 hours.",
  },

  isActive: true,
});

// ============================================================
// PUBLIC — GET /api/contact
// ============================================================
exports.getPublicContact = async (req, res) => {
  try {
    let contact = await Contact.findOne({ isActive: true });
    if (!contact) contact = await Contact.create(defaultContact());

    res.json({
      success: true,
      data: {
        hero: contact.hero || {},
        contactInfo: contact.contactInfo || {},
        // legacy still returned so nothing breaks
        quickContacts: sortActive(contact.quickContacts),
        leftSide: contact.leftSide || {},
        socialLinks: sortActive(contact.socialLinks),
        map: contact.map || {},
        faqs: contact.faqs || [],
        cta: contact.cta || {},
        form: contact.form || {},
      },
    });
  } catch (error) {
    console.error('getPublicContact error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — GET /api/contact/admin
// ============================================================
exports.getAdminContact = async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) contact = await Contact.create(defaultContact());
    res.json({ success: true, data: contact });
  } catch (error) {
    console.error('getAdminContact error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — PUT /api/contact/admin
// ============================================================
exports.updateContact = async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) contact = await Contact.create(defaultContact());

    const {
      hero,
      contactInfo,
      quickContacts,
      leftSide,
      socialLinks,
      map,
      faqs,
      cta,
      form,
      isActive,
    } = req.body;

    // ---- Singular subdocuments ----
    if (hero)        contact.hero        = { ...contact.hero.toObject?.() ?? contact.hero, ...hero };
    if (contactInfo) contact.contactInfo = { ...contact.contactInfo?.toObject?.() ?? contact.contactInfo, ...contactInfo };
    if (leftSide)    contact.leftSide    = { ...contact.leftSide?.toObject?.() ?? contact.leftSide, ...leftSide };
    if (map)         contact.map         = { ...contact.map?.toObject?.() ?? contact.map, ...map };
    if (cta)         contact.cta         = { ...contact.cta?.toObject?.() ?? contact.cta, ...cta };
    if (form)        contact.form        = { ...contact.form?.toObject?.() ?? contact.form, ...form };
    if (isActive !== undefined) contact.isActive = isActive;

    // ---- Arrays (with displayOrder auto-fill) ----
    if (Array.isArray(quickContacts)) {
      contact.quickContacts = quickContacts.map((item, i) => ({
        ...item,
        displayOrder: item.displayOrder ?? i,
      }));
    }

    if (Array.isArray(socialLinks)) {
      contact.socialLinks = socialLinks.map((item, i) => ({
        ...item,
        displayOrder: item.displayOrder ?? i,
      }));
    }

    if (Array.isArray(faqs)) {
      // Validate required fields to avoid silent failures
      const cleanedFaqs = faqs
        .filter((f) => f && f.q && f.a)
        .map((f) => ({
          icon: f.icon || 'FaQuestionCircle',
          color: f.color || 'peach',
          q: f.q.trim(),
          a: f.a.trim(),
        }));
      contact.faqs = cleanedFaqs;
    }

    contact.updatedBy = req.user?._id || req.user?.id;
    await contact.save();

    res.json({
      success: true,
      data: contact,
      message: 'Contact page updated',
    });
  } catch (error) {
    console.error('updateContact error:', error);
    if (error.name === 'ValidationError') {
      const msgs = Object.values(error.errors).map((e) => e.message);
      return res
        .status(400)
        .json({ success: false, error: msgs.join(' ') });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — POST /api/contact/admin/reset
// ============================================================
exports.resetContact = async (req, res) => {
  try {
    await Contact.deleteMany({});
    const contact = await Contact.create(defaultContact());
    res.json({
      success: true,
      data: contact,
      message: 'Contact reset to default',
    });
  } catch (error) {
    console.error('resetContact error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// ADMIN — GET /api/contact/admin/raw-data
// ============================================================
exports.getRawData = async (req, res) => {
  try {
    const contact = await Contact.findOne().lean();
    if (!contact)
      return res
        .status(404)
        .json({ success: false, error: 'No contact data' });
    res.json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// ============================================================
// PUBLIC — POST /api/contact (form submit)
// ============================================================
exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res
        .status(400)
        .json({ success: false, error: 'Please fill in all required fields' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ success: false, error: 'Please provide a valid email address' });
    }

    console.log('📧 New Contact Form Submission:');
    console.log(`  Name: ${name}`);
    console.log(`  Email: ${email}`);
    console.log(`  Phone: ${phone}`);
    console.log(`  Subject: ${subject || 'General Inquiry'}`);
    console.log(`  Message: ${message}`);

    const emailResult = await sendContactFormEmails({
      name,
      email,
      phone,
      subject: subject || 'General Inquiry',
      message,
    });

    if (!emailResult.success) {
      console.error('❌ Email sending failed:', emailResult.error);
    }

    res.json({
      success: true,
      message:
        'Thank you for your message! We will get back to you within 24 hours.',
    });
  } catch (error) {
    console.error('submitContactForm error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send message. Please try again later.',
    });
  }
};