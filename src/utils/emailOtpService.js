
// // utils/emailOtpService.js
// const { sendEmail, getFromAddress } = require('./emailService');

// // Nishita's Creation Brand Colors - Red / Black / Cream
// const NISHITAS_COLORS = {
//   primary: '#CF1B34',        // Brand Red
//   secondary: '#a81428',      // Deep Red
//   accent: '#e33a52',         // Light Red accent
//   darkInk: '#1a1a1a',        // Ink Black
//   textDark: '#1a1a1a',       // Ink Black (main text)
//   textLight: '#6b6b6b',      // Muted Gray
//   white: '#FFFFFF',          // White
//   lightBg: '#F2F1E6',        // Warm Cream background
//   border: '#e6e4d8',         // Warm cream border
//   success: '#4c8a5b',        // Green for success
//   warning: '#b8860b',        // Deep Amber for warnings
//   gold: '#b8860b'            // Amber accent
// };

// // Brand tagline â€” English only
// const TAGLINE_EN = "Blockprint, AppliquÃ©, and Handcrafted from Jessore â€” Every piece is made in our own workshop by skilled artisans.";

// // Generate 6-digit OTP
// const generateOTP = () => {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// };

// /**
//  * Send OTP email with Nishita's Creation branding using database-stored system email settings
//  * @param {string} email - Recipient email address
//  * @param {string} otp - 6-digit OTP code
//  * @param {string} contactPerson - User's name
//  * @returns {Promise<boolean>}
//  */
// const sendOTPEmail = async (email, otp, contactPerson) => {
//   try {
//     // Get from address from database settings (system type)
//     const from = await getFromAddress('system');
    
//     if (!from.email) {
//       throw new Error('System email not configured. Please set up email settings in admin panel.');
//     }

//     console.log(`ðŸ“§ Attempting to send OTP email to: ${email}`);
//     console.log(`ðŸ“§ From: ${from.email} (${from.name})`);

//     const html = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <style>
//           @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap');
//         </style>
//       </head>
//       <body style="font-family: 'Raleway', 'Inter', 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background-color: ${NISHITAS_COLORS.lightBg};">
//         <div style="max-width: 600px; margin: 20px auto; background-color: ${NISHITAS_COLORS.white}; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 40px rgba(26, 26, 26, 0.08); border: 1px solid ${NISHITAS_COLORS.border};">
          
//           <!-- Header with Nishita's Creation Branding -->
//           <div style="background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary}); padding: 35px 20px 30px; text-align: center; position: relative;">
//             <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, ${NISHITAS_COLORS.gold}, ${NISHITAS_COLORS.primary}, ${NISHITAS_COLORS.gold});"></div>
//             <div style="display: inline-block; background: rgba(255,255,255,0.12); border-radius: 10px; padding: 12px 24px; margin-bottom: 15px; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2);">
//               <span style="font-size: 24px; margin-right: 8px; color: ${NISHITAS_COLORS.white};">âœ¦</span>
//               <span style="font-family: 'Raleway', 'Inter', sans-serif; color: ${NISHITAS_COLORS.white}; font-weight: 700; font-size: 22px; letter-spacing: 1px;">Nishita's Creation</span>
//             </div>
//             <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0; font-size: 12px; font-family: 'Raleway', 'Inter', sans-serif; letter-spacing: 3px; text-transform: uppercase;">Handcrafted Clothing</p>
//           </div>
          
//           <!-- Content -->
//           <div style="padding: 40px 30px;">
//             <h2 style="color: ${NISHITAS_COLORS.textDark}; margin-top: 0; font-family: 'Raleway', 'Inter', sans-serif; font-size: 22px; font-weight: 700;">
//               Welcome to Nishita's Creation, ${contactPerson}!
//             </h2>
            
//             <p style="color: ${NISHITAS_COLORS.textLight}; line-height: 1.8; margin-bottom: 20px; font-size: 15px; font-family: 'Raleway', 'Inter', sans-serif;">
//               Thank you for joining <strong>Nishita's Creation</strong> â€” a handcrafted clothing brand rooted in tradition. 
//               To complete your registration and unlock access to our collection, please verify your email address using the OTP below:
//             </p>

//             <!-- Brand tagline block -->
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border-left: 4px solid ${NISHITAS_COLORS.primary}; padding: 18px 20px; margin: 20px 0; border-radius: 8px; border: 1px solid ${NISHITAS_COLORS.border};">
//               <p style="color: ${NISHITAS_COLORS.textDark}; margin: 0; font-size: 13px; line-height: 1.8; font-family: 'Raleway', 'Inter', sans-serif; font-style: italic;">
//                 ${TAGLINE_EN}
//               </p>
//             </div>
            
//             <!-- OTP Box -->
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border: 2px solid ${NISHITAS_COLORS.primary}; border-radius: 10px; padding: 30px; text-align: center; margin: 30px 0; box-shadow: 0 4px 20px rgba(207, 27, 52, 0.12);">
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin-bottom: 10px; letter-spacing: 3px; text-transform: uppercase; font-weight: 600; font-family: 'Raleway', 'Inter', sans-serif;">Verification Code</p>
//               <h1 style="font-size: 48px; letter-spacing: 14px; background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 10px 0; font-family: 'Raleway', 'Inter', sans-serif; font-weight: 700;">${otp}</h1>
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin-top: 10px; font-family: 'Raleway', 'Inter', sans-serif;">Enter this code to verify your email</p>
//             </div>
            
//             <p style="color: ${NISHITAS_COLORS.textLight}; line-height: 1.8; font-family: 'Raleway', 'Inter', sans-serif;">
//               This OTP is valid for <strong style="color: ${NISHITAS_COLORS.primary};">10 minutes</strong>.
//             </p>
            
//             <!-- Benefits Section -->
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border-radius: 10px; padding: 25px; margin: 30px 0; border: 1px solid ${NISHITAS_COLORS.border};">
//               <p style="color: ${NISHITAS_COLORS.textDark}; font-weight: 700; margin-bottom: 15px; text-align: center; font-size: 15px; font-family: 'Raleway', 'Inter', sans-serif; letter-spacing: 0.5px;">What Awaits You at Nishita's Creation</p>
//               <table style="width: 100%; font-size: 13px; font-family: 'Raleway', 'Inter', sans-serif;">
//                 <tr>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.primary}; font-size: 16px; width: 30px;">âœ¦</td>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.textDark};">Handcrafted blockprint, appliquÃ©, and Jessore handwork</td>
//                 </tr>
//                 <tr>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.primary}; font-size: 16px;">âœ¦</td>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.textDark};">Made in our own workshop by skilled artisans</td>
//                 </tr>
//                 <tr>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.primary}; font-size: 16px;">âœ¦</td>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.textDark};">Timeless designs, quality fabrics, honest craftsmanship</td>
//                 </tr>
//                 <tr>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.primary}; font-size: 16px;">âœ¦</td>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.textDark};">Fast and reliable delivery across Bangladesh</td>
//                 </tr>
//                 <tr>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.primary}; font-size: 16px;">âœ¦</td>
//                   <td style="padding: 8px 0; color: ${NISHITAS_COLORS.textDark};">Personal customer care and styling support</td>
//                 </tr>
//               </table>
//             </div>
            
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border-left: 4px solid ${NISHITAS_COLORS.primary}; padding: 18px 20px; margin: 20px 0; border-radius: 8px; border: 1px solid ${NISHITAS_COLORS.border};">
//               <p style="color: ${NISHITAS_COLORS.textLight}; margin: 0; font-size: 13px; font-family: 'Raleway', 'Inter', sans-serif;">
//                 <strong style="color: ${NISHITAS_COLORS.primary};">Important:</strong> If you didn't request this registration, please ignore this email. 
//                 Your account will not be activated without verification.
//               </p>
//             </div>
            
//             <!-- Divider -->
//             <div style="height: 2px; background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent); margin: 25px 0;"></div>
            
//             <!-- Call to Action -->
//             <div style="text-align: center; margin-top: 20px;">
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 13px; margin-bottom: 15px; font-family: 'Raleway', 'Inter', sans-serif;">
//                 Ready to explore the collection?
//               </p>
//               <div style="text-align: center; margin: 15px 0 10px;">
//                 <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://nishitascreation.com'}/products" 
//                    style="display: inline-block; background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary}); color: #FFFFFF !important; padding: 12px 30px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 14px; box-shadow: 0 4px 15px rgba(207, 27, 52, 0.3); font-family: 'Raleway', 'Inter', sans-serif;">
//                   Browse Our Collection
//                 </a>
//               </div>
//             </div>
//           </div>
          
//           <!-- Footer -->
//           <div style="background: ${NISHITAS_COLORS.lightBg}; padding: 25px 30px; text-align: center; border-top: 1px solid ${NISHITAS_COLORS.border};">
//             <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin: 0; font-family: 'Raleway', 'Inter', sans-serif;">
//               &copy; ${new Date().getFullYear()} Nishita's Creation. All rights reserved.<br>
//               <span style="font-size: 11px; color: ${NISHITAS_COLORS.primary};">Handcrafted clothing from Jessore â€” made with care, worn with pride.</span>
//             </p>
//             <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 11px; margin-top: 10px; font-family: 'Raleway', 'Inter', sans-serif;">
//               <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://nishitascreation.com'}" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none; font-weight: 600;">Visit Our Store</a> | 
//               <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://nishitascreation.com'}/contact" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none; font-weight: 600;">Support Center</a>
//             </p>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Plain text version
//     const text = `
//       Welcome to Nishita's Creation, ${contactPerson}!

//       Thank you for joining Nishita's Creation â€” a handcrafted clothing brand rooted in tradition.

//       ${TAGLINE_EN}

//       Your OTP verification code is: ${otp}

//       This code is valid for 10 minutes.

//       What Awaits You at Nishita's Creation:
//       âœ¦ Handcrafted blockprint, appliquÃ©, and Jessore handwork
//       âœ¦ Made in our own workshop by skilled artisans
//       âœ¦ Timeless designs, quality fabrics, honest craftsmanship
//       âœ¦ Fast and reliable delivery across Bangladesh
//       âœ¦ Personal customer care and styling support

//       Important: If you didn't request this registration, please ignore this email.

//       Visit us at: ${process.env.NEXT_PUBLIC_APP_URL || 'https://nishitascreation.com'}
//       Support: ${process.env.NEXT_PUBLIC_APP_URL || 'https://nishitascreation.com'}/contact
//     `;

//     // Send email using the system email configuration
//     const result = await sendEmail(
//       email,
//       'Verify Your Email - Nishita\'s Creation',
//       html,
//       text,
//       'system'  // Use 'system' email type for OTP emails
//     );

//     if (result.success) {
//       console.log(`âœ… OTP email sent successfully to ${email}`);
//       console.log(`ðŸ“§ Message ID: ${result.messageId}`);
//       return true;
//     } else {
//       throw new Error(result.error);
//     }
//   } catch (error) {
//     console.error('âŒ Email send error details:', {
//       error: error.message,
//       stack: error.stack
//     });
    
//     // More specific error messages
//     if (error.message.includes('authentication')) {
//       throw new Error('Email authentication failed. Please check your SMTP username and password in the admin panel.');
//     } else if (error.message.includes('connect') || error.message.includes('ENETUNREACH')) {
//       throw new Error(`Could not connect to SMTP server. Please check your network and firewall settings.`);
//     } else if (error.message.includes('timeout')) {
//       throw new Error('Connection to SMTP server timed out. Please check your network.');
//     } else {
//       throw new Error(`Failed to send OTP email: ${error.message}`);
//     }
//   }
// };

// module.exports = {
//   generateOTP,
//   sendOTPEmail
// };

// utils/emailOtpService.js
const { sendEmail, getFromAddress } = require('./emailService');
const { getFooterContact } = require('./footerContact');

// ============================================================
// TOYMART BRAND TOKENS  (mirrors components/contact/ContactClient.jsx)
// ============================================================
const TOYMART_COLORS = {
  brand: '#2f686e',        // Primary teal
  brandDark: '#25565b',    // Deep teal
  brandLight: '#D4EDEE',   // Soft teal
  blue: '#3279B7',         // Accent blue
  blueDark: '#245B8A',     // Deep blue
  blueLight: '#E6F4FA',    // Sky light
  sunnyGlow: '#FFF1BA',    // Sunny accent
  peachGlow: '#FFEEE1',    // Peach accent
  mintGlow: '#D0FAE7',     // Mint accent
  skyDeep: '#D4EFF7',      // Sky deep
  skyForm: '#EFF8FC',      // Form surface
  brandSoftBg: '#F8FBFB',  // Page-soft background
  textPrimary: '#1f2937',  // Ink
  textMuted: '#6b7280',    // Muted gray
  textSoft: '#9ca3af',     // Soft gray
  border: '#e5e7eb',       // Hairline
  white: '#FFFFFF',
  success: '#406657',
  star: '#DCBF00',
};

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

// Brand tagline — English only
const TAGLINE_EN = "Safe, fun, and age-appropriate toys for every child — curated with care and delivered across Bangladesh.";

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP email with Anime Kido branding using database-stored system email settings
 * @param {string} email - Recipient email address
 * @param {string} otp - 6-digit OTP code
 * @param {string} contactPerson - User's name
 * @returns {Promise<boolean>}
 */
const sendOTPEmail = async (email, otp, contactPerson) => {
  try {
    // Get from address from database settings (system type)
    const from = await getFromAddress('system');
    const footerContact = await getFooterContact();

    if (!from.email) {
      throw new Error('System email not configured. Please set up email settings in admin panel.');
    }

    console.log(`📧 Attempting to send OTP email to: ${email}`);
    console.log(`📧 From: ${from.email} (${from.name})`);

    const frontendUrl = process.env.FRONTEND_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://dashing-melba-2bf5aa.netlify.app';
    const currentYear = new Date().getFullYear();

    // ============================================================
    // BUILD EMAIL HTML — TOYMART BRANDED
    // ============================================================
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify Your Email — Anime Kido</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        </style>
      </head>
      <body style="font-family: ${FONT_BODY}; margin: 0; padding: 0; background-color: ${TOYMART_COLORS.blueLight}; line-height: 1.6; color: ${TOYMART_COLORS.textPrimary};">
        <div style="max-width: 600px; margin: 24px auto; background-color: ${TOYMART_COLORS.white}; border-radius: 20px; overflow: hidden; box-shadow: 0 12px 40px rgba(47, 104, 110, 0.12); border: 1px solid ${TOYMART_COLORS.border};">

          <!-- HEADER -->
          <div style="background: linear-gradient(135deg, ${TOYMART_COLORS.blueLight} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%); padding: 36px 24px 28px; text-align: center; position: relative;">
            <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 6px; background: linear-gradient(90deg, ${TOYMART_COLORS.mintGlow}, ${TOYMART_COLORS.sunnyGlow}, ${TOYMART_COLORS.brand});"></div>

            <div style="display: inline-flex; align-items: center; gap: 6px; background: ${TOYMART_COLORS.white}; color: ${TOYMART_COLORS.brand}; border: 1px solid ${TOYMART_COLORS.brand}66; padding: 6px 16px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 14px; font-family: ${FONT_BODY};">
              <span>★</span>
              <span>Verify Your Email</span>
            </div>

            <h1 style="color: ${TOYMART_COLORS.textPrimary}; margin: 0; font-size: 26px; font-weight: 800; font-family: ${FONT_HEADING}; line-height: 1.25;">
              Welcome to <span style="display: inline-block; background: ${TOYMART_COLORS.sunnyGlow}; color: #5B4E00; padding: 2px 10px; border-radius: 8px;">Anime Kido</span>,<br>
              ${contactPerson.split(' ')[0] || contactPerson} 🧸
            </h1>

            <p style="color: ${TOYMART_COLORS.textMuted}; margin: 12px 0 0 0; font-size: 13px; font-family: ${FONT_BODY};">
              One quick step to unlock your account
            </p>
          </div>

          <!-- CONTENT -->
          <div style="padding: 30px 30px 20px; text-align: left;">

            <p style="font-size: 16px; margin: 0 0 14px 0; color: ${TOYMART_COLORS.textPrimary}; font-family: ${FONT_BODY};">
              Hello, <strong>${contactPerson}</strong>!
            </p>

            <p style="font-size: 15px; margin: 0 0 20px 0; color: ${TOYMART_COLORS.textMuted}; font-family: ${FONT_BODY};">
              Thank you for joining <strong style="color: ${TOYMART_COLORS.textPrimary};">Anime Kido</strong> — a playful world of safe, fun, and age-appropriate toys for every child.
              To complete your registration and unlock access to our collection, please verify your email address using the OTP below:
            </p>

            <!-- BRAND TAGLINE -->
            <div style="background: ${TOYMART_COLORS.peachGlow}; border-left: 4px solid ${TOYMART_COLORS.brand}; padding: 16px 20px; margin: 18px 0; border-radius: 12px; border: 1px solid ${TOYMART_COLORS.brand}1A;">
              <p style="color: ${TOYMART_COLORS.textPrimary}; margin: 0; font-size: 13px; line-height: 1.8; font-family: ${FONT_BODY}; font-style: italic;">
                ${TAGLINE_EN}
              </p>
            </div>

            <!-- OTP BOX -->
            <div style="background: ${TOYMART_COLORS.skyForm}; border: 2px solid ${TOYMART_COLORS.brand}; border-radius: 16px; padding: 30px 20px; text-align: center; margin: 24px 0; box-shadow: 0 8px 24px rgba(47, 104, 110, 0.10);">
              <p style="color: ${TOYMART_COLORS.textSoft}; font-size: 11px; margin: 0 0 10px 0; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; font-family: ${FONT_BODY};">
                Verification Code
              </p>
              <div style="font-size: 44px; letter-spacing: 12px; color: ${TOYMART_COLORS.brand}; margin: 8px 0; font-family: ${FONT_HEADING}; font-weight: 800; line-height: 1.2; padding-left: 12px;">
                ${otp}
              </div>
              <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 12px; margin: 10px 0 0 0; font-family: ${FONT_BODY};">
                Enter this code to verify your email
              </p>
            </div>

            <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 15px; line-height: 1.7; font-family: ${FONT_BODY}; margin: 0 0 18px 0;">
              This OTP is valid for <strong style="color: ${TOYMART_COLORS.brand};">10 minutes</strong>.
            </p>

            <!-- BENEFITS SECTION -->
            <div style="background: ${TOYMART_COLORS.skyForm}; border-radius: 14px; padding: 20px 22px; margin: 18px 0; border: 1px solid ${TOYMART_COLORS.brand}1A;">
              <p style="color: ${TOYMART_COLORS.textPrimary}; font-weight: 800; margin: 0 0 14px 0; text-align: center; font-size: 13px; font-family: ${FONT_HEADING}; letter-spacing: 0.08em; text-transform: uppercase;">
                What Awaits You at Anime Kido
              </p>
              <table style="width: 100%; font-size: 13px; font-family: ${FONT_BODY};">
                <tr>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.brand}; font-size: 16px; width: 30px; vertical-align: top;">✦</td>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.textMuted};">Curated toys — safe, fun, and age-appropriate picks for every child</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.brand}; font-size: 16px; vertical-align: top;">✦</td>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.textMuted};">Genuine quality — 100% authentic products, sourced with care</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.brand}; font-size: 16px; vertical-align: top;">✦</td>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.textMuted};">Fast delivery — quick, reliable shipping across Bangladesh</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.brand}; font-size: 16px; vertical-align: top;">✦</td>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.textMuted};">Personal support — our team is here to help you</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.brand}; font-size: 16px; vertical-align: top;">✦</td>
                  <td style="padding: 8px 0; color: ${TOYMART_COLORS.textMuted};">Member offers — exclusive deals and reward points for our community</td>
                </tr>
              </table>
            </div>

            <!-- IMPORTANT NOTICE -->
            <div style="background: ${TOYMART_COLORS.peachGlow}; border-left: 4px solid ${TOYMART_COLORS.brand}; padding: 16px 20px; margin: 18px 0; border-radius: 12px; border: 1px solid ${TOYMART_COLORS.brand}1A;">
              <p style="color: ${TOYMART_COLORS.textMuted}; margin: 0; font-size: 13px; font-family: ${FONT_BODY};">
                <strong style="color: ${TOYMART_COLORS.brand};">🔒 Important:</strong> If you didn't request this registration, please ignore this email.
                Your account will not be activated without verification.
              </p>
            </div>

            <!-- DIVIDER -->
            <div style="height: 1px; background: linear-gradient(90deg, transparent, ${TOYMART_COLORS.border}, transparent); margin: 24px 0 18px;"></div>

            <!-- CTA -->
            <div style="text-align: center; margin-top: 8px;">
              <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 13px; margin: 0 0 14px 0; font-family: ${FONT_BODY};">
                Ready to explore the collection?
              </p>
              <a href="${frontendUrl}/products"
                 style="display: inline-block; background: ${TOYMART_COLORS.brand}; color: #FFFFFF !important; padding: 13px 32px; text-decoration: none; border-radius: 999px; font-weight: 700; font-size: 14px; box-shadow: 0 8px 20px rgba(47, 104, 110, 0.28); font-family: ${FONT_BODY};">
                Browse Our Toys →
              </a>
            </div>

            <!-- SUPPORT BOX -->
            <div style="text-align: center; padding: 18px 20px; background: ${TOYMART_COLORS.mintGlow}; border-radius: 14px; border: 1px solid ${TOYMART_COLORS.success}33; margin-top: 24px;">
              <p style="color: ${TOYMART_COLORS.textPrimary}; font-size: 13px; margin: 0 0 6px 0; font-family: ${FONT_BODY}; font-weight: 600;">
                Need help? Our friendly team is here for you.
              </p>
              <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 13px; margin: 0; font-family: ${FONT_BODY};">
                Contact us at
                <a href="mailto:${from.email}" style="color: ${TOYMART_COLORS.brand}; text-decoration: none; font-weight: 700;">${from.email}</a>
              </p>
              <p style="font-size: 12px; margin: 10px 0 0 0; color: ${TOYMART_COLORS.success}; font-family: ${FONT_BODY}; font-weight: 600;">
                Parent-Trusted • Bangladesh-Wide Delivery
              </p>
            </div>
          </div>

          <!-- FOOTER -->
          <div style="padding: 0 30px 30px; text-align: left;">
            <p style="margin: 0; font-family: ${FONT_BODY}; font-size: 15px; color: ${TOYMART_COLORS.textPrimary};">
              Warm regards,
            </p>
            <p style="margin: 2px 0 0 0; font-size: 17px; font-weight: 800; color: ${TOYMART_COLORS.brand}; font-family: ${FONT_HEADING};">
              The Anime Kido Team
            </p>
            <p style="font-size: 12px; color: ${TOYMART_COLORS.textSoft}; margin-top: 14px; line-height: 1.7; font-family: ${FONT_BODY};">
              📍 ${footerContact.address}<br>
              📞 ${footerContact.phone} &nbsp;•&nbsp; ✉️ ${from.email}<br>
              <a href="${frontendUrl}" style="color: ${TOYMART_COLORS.brand}; text-decoration: none;">${frontendUrl}</a>
            </p>
            <p style="font-size: 11px; color: ${TOYMART_COLORS.textSoft}; margin-top: 16px; font-family: ${FONT_BODY};">
              &copy; ${currentYear} Anime Kido. All rights reserved.
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    // ============================================================
    // PLAIN TEXT VERSION
    // ============================================================
    const text = `
Welcome to Anime Kido, ${contactPerson}!

Thank you for joining Anime Kido — a playful world of safe, fun, and age-appropriate toys for every child.

${TAGLINE_EN}

Your OTP verification code is: ${otp}

This code is valid for 10 minutes.

What Awaits You at Anime Kido:
✦ Curated toys — safe, fun, and age-appropriate picks for every child
✦ Genuine quality — 100% authentic products, sourced with care
✦ Fast delivery — quick, reliable shipping across Bangladesh
✦ Personal support — our team is here to help you
✦ Member offers — exclusive deals and reward points for our community

Important: If you didn't request this registration, please ignore this email.

Need help? Contact our support team at: ${from.email}

Warm regards,
The Anime Kido Team

${footerContact.address}
Phone: ${footerContact.phone}
Email: ${from.email}
Visit us at: ${frontendUrl}
Support: ${frontendUrl}/contact
    `;

    // Send email using the system email configuration
    const result = await sendEmail(
      email,
      '🧸 Anime Kido — Verify Your Email Address',
      html,
      text,
      'system'  // Use 'system' email type for OTP emails
    );

    if (result.success) {
      console.log(`✅ OTP email sent successfully to ${email}`);
      console.log(`📧 Message ID: ${result.messageId}`);
      return true;
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('❌ Email send error details:', {
      error: error.message,
      stack: error.stack
    });

    // More specific error messages
    if (error.message.includes('authentication')) {
      throw new Error('Email authentication failed. Please check your SMTP username and password in the admin panel.');
    } else if (error.message.includes('connect') || error.message.includes('ENETUNREACH')) {
      throw new Error(`Could not connect to SMTP server. Please check your network and firewall settings.`);
    } else if (error.message.includes('timeout')) {
      throw new Error('Connection to SMTP server timed out. Please check your network.');
    } else {
      throw new Error(`Failed to send OTP email: ${error.message}`);
    }
  }
};

module.exports = {
  generateOTP,
  sendOTPEmail
};
