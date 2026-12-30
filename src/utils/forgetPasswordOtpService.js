
// // utils/forgetPasswordOtpService.js
// const { sendEmail, getFromAddress } = require('./emailService');

// // Generate 6-digit OTP
// const generateOTP = () => {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// };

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

// /**
//  * Send password reset OTP email using database-stored system email settings
//  * @param {string} email - Recipient email address
//  * @param {string} otp - 6-digit OTP code
//  * @param {string} userName - User's name
//  * @returns {Promise<boolean>}
//  */
// const sendPasswordResetOTP = async (email, otp, userName) => {
//   try {
//     // Get from address from database settings (system type)
//     const from = await getFromAddress('system');
    
//     if (!from.email) {
//       throw new Error('System email not configured. Please set up email settings in admin panel.');
//     }

//     console.log(`ðŸ“§ Attempting to send password reset OTP to: ${email}`);
//     console.log(`ðŸ“§ From: ${from.email} (${from.name})`);

//     // Build email HTML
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
//               Hello, ${userName}!
//             </h2>
            
//             <p style="color: ${NISHITAS_COLORS.textLight}; line-height: 1.8; font-size: 15px; font-family: 'Raleway', 'Inter', sans-serif;">
//               We received a request to reset your password for your Nishita's Creation account. No worries â€” we've got you covered.
//             </p>
            
//             <!-- OTP Box -->
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border: 2px solid ${NISHITAS_COLORS.primary}; border-radius: 10px; padding: 30px; text-align: center; margin: 30px 0; box-shadow: 0 4px 20px rgba(207, 27, 52, 0.12);">
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin: 0 0 10px 0; letter-spacing: 3px; text-transform: uppercase; font-weight: 600; font-family: 'Raleway', 'Inter', sans-serif;">Password Reset Code</p>
//               <h1 style="font-size: 48px; letter-spacing: 14px; background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin: 10px 0; font-family: 'Raleway', 'Inter', sans-serif; font-weight: 700;">${otp}</h1>
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin-top: 10px; font-family: 'Raleway', 'Inter', sans-serif;">Enter this code to reset your password</p>
//             </div>
            
//             <p style="color: ${NISHITAS_COLORS.textLight}; line-height: 1.8; font-family: 'Raleway', 'Inter', sans-serif;">
//               This OTP is valid for <strong style="color: ${NISHITAS_COLORS.primary};">10 minutes</strong>.
//             </p>
            
//             <div style="background: ${NISHITAS_COLORS.lightBg}; border-left: 4px solid ${NISHITAS_COLORS.primary}; padding: 18px 20px; margin: 30px 0; border-radius: 8px; border: 1px solid ${NISHITAS_COLORS.border};">
//               <p style="color: ${NISHITAS_COLORS.textLight}; margin: 0; font-size: 14px; line-height: 1.6; font-family: 'Raleway', 'Inter', sans-serif;">
//                 <strong style="color: ${NISHITAS_COLORS.primary};">Security Notice:</strong> If you didn't request this password reset, please ignore this email. Your account security is important to us.
//               </p>
//             </div>
            
//             <!-- Divider -->
//             <div style="height: 2px; background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent); margin: 25px 0;"></div>
            
//             <div style="text-align: center; margin-top: 30px; padding: 20px 25px; background: ${NISHITAS_COLORS.lightBg}; border-radius: 10px; border: 1px solid ${NISHITAS_COLORS.border};">
//               <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 13px; margin: 5px 0; font-family: 'Raleway', 'Inter', sans-serif;">
//                 Need help? Contact our support team at 
//                 <a href="mailto:${from.email}" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none; font-weight: 600;">${from.email}</a>
//               </p>
//               <p style="font-size: 12px; margin-top: 8px; color: ${NISHITAS_COLORS.primary}; font-family: 'Raleway', 'Inter', sans-serif;">Handcrafted clothing from Jessore â€” made with care, worn with pride.</p>
//             </div>
//           </div>
          
//           <!-- Footer -->
//           <div style="background: ${NISHITAS_COLORS.lightBg}; padding: 25px 30px; text-align: center; border-top: 1px solid ${NISHITAS_COLORS.border};">
//             <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 12px; margin: 0; font-family: 'Raleway', 'Inter', sans-serif;">
//               &copy; ${new Date().getFullYear()} Nishita's Creation. All rights reserved.<br>
//               <span style="font-size: 11px; color: ${NISHITAS_COLORS.primary};">Handcrafted clothing from Jessore â€” made with care, worn with pride.</span>
//             </p>
//             <p style="color: ${NISHITAS_COLORS.textLight}; font-size: 11px; margin-top: 10px; font-family: 'Raleway', 'Inter', sans-serif;">
//               <a href="${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none; font-weight: 600;">Visit Our Store</a> | 
//               <a href="${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}/support" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none; font-weight: 600;">Support Center</a>
//             </p>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Plain text version
//     const text = `
//       Hello ${userName},
      
//       We received a request to reset your password for your Nishita's Creation account.
      
//       Your password reset OTP is: ${otp}
      
//       This OTP is valid for 10 minutes.
      
//       If you didn't request this password reset, please ignore this email. Your account security is important to us.
      
//       Need help? Contact our support team at: ${from.email}
      
//       Visit us at: ${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}
//     `;

//     // Send email using the system email configuration
//     const result = await sendEmail(
//       email,
//       'Password Reset Request - Nishita\'s Creation',
//       html,
//       text,
//       'system'  // Use 'system' email type
//     );

//     if (result.success) {
//       console.log(`âœ… Password reset OTP sent successfully to ${email}`);
//       console.log(`ðŸ“§ Message ID: ${result.messageId}`);
//       return true;
//     } else {
//       throw new Error(result.error);
//     }
//   } catch (error) {
//     console.error('âŒ Password reset email error:', error.message);
//     throw error;
//   }
// };

// module.exports = {
//   generateOTP,
//   sendPasswordResetOTP
// };



// utils/forgetPasswordOtpService.js
const { sendEmail, getFromAddress } = require('./emailService');
const { getFooterContact } = require('./footerContact');

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// ============================================================
// TOYMART BRAND TOKENS  (mirrors components/contact/ContactClient.jsx)
// ============================================================
const TOYMART_COLORS = {
  brand: '#2f686e',        // Primary teal
  brandDark: '#25565b',    // Deep teal
  brandLight: '#D4EDEE',   // Soft teal
  brandSoftBg: '#F8FBFB',  // Page-soft background
  peachGlow: '#FFEEE1',    // Peach accent
  mintGlow: '#D0FAE7',     // Mint accent
  sunnyGlow: '#FFF1BA',    // Sunny accent
  skyGlow: '#E6F4FA',      // Sky light
  skyDeep: '#D4EFF7',      // Sky deep
  skyForm: '#EFF8FC',      // Form surface
  textPrimary: '#1f2937',  // Ink
  textMuted: '#6b7280',    // Muted gray
  textSoft: '#9ca3af',     // Soft gray
  border: '#e5e7eb',       // Hairline
  white: '#FFFFFF',
  success: '#406657',      // Success green
  danger: '#BA1A1A',       // Danger red
  star: '#DCBF00',         // Gold star
};

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

/**
 * Send password reset OTP email using database-stored system email settings
 * @param {string} email - Recipient email address
 * @param {string} otp - 6-digit OTP code
 * @param {string} userName - User's name
 * @returns {Promise<boolean>}
 */
const sendPasswordResetOTP = async (email, otp, userName) => {
  try {
    // Get from address from database settings (system type)
    const from = await getFromAddress('system');
    const footerContact = await getFooterContact();

    if (!from.email) {
      throw new Error('System email not configured. Please set up email settings in admin panel.');
    }

    console.log(`📧 Attempting to send password reset OTP to: ${email}`);
    console.log(`📧 From: ${from.email} (${from.name})`);

    const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';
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
        <title>Anime Kido — Password Reset Code</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        </style>
      </head>
      <body style="font-family: ${FONT_BODY}; margin: 0; padding: 0; background-color: ${TOYMART_COLORS.skyGlow}; line-height: 1.6; color: ${TOYMART_COLORS.textPrimary};">
        <div style="max-width: 600px; margin: 24px auto; background-color: ${TOYMART_COLORS.white}; border-radius: 20px; overflow: hidden; box-shadow: 0 12px 40px rgba(47, 104, 110, 0.12); border: 1px solid ${TOYMART_COLORS.border};">

          <!-- HEADER -->
          <div style="background: linear-gradient(135deg, ${TOYMART_COLORS.skyGlow} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%); padding: 36px 24px 28px; text-align: center; position: relative;">
            <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 6px; background: linear-gradient(90deg, ${TOYMART_COLORS.mintGlow}, ${TOYMART_COLORS.sunnyGlow}, ${TOYMART_COLORS.brand});"></div>

            <div style="display: inline-flex; align-items: center; gap: 6px; background: ${TOYMART_COLORS.white}; color: ${TOYMART_COLORS.brand}; border: 1px solid ${TOYMART_COLORS.brand}66; padding: 6px 16px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 14px; font-family: ${FONT_BODY};">
              <span>★</span>
              <span>Password Reset</span>
            </div>

            <h1 style="color: ${TOYMART_COLORS.textPrimary}; margin: 0; font-size: 26px; font-weight: 800; font-family: ${FONT_HEADING}; line-height: 1.25;">
              Let&apos;s get you back to<br>
              <span style="display: inline-block; background: ${TOYMART_COLORS.sunnyGlow}; color: #5B4E00; padding: 2px 10px; border-radius: 8px;">Anime Kido</span> 🧸
            </h1>

            <p style="color: ${TOYMART_COLORS.textMuted}; margin: 12px 0 0 0; font-size: 13px; font-family: ${FONT_BODY};">
              We received a request to reset your password
            </p>
          </div>

          <!-- CONTENT -->
          <div style="padding: 30px 30px 20px; text-align: left;">

            <p style="font-size: 16px; margin: 0 0 14px 0; color: ${TOYMART_COLORS.textPrimary}; font-family: ${FONT_BODY};">
              Hello, <strong>${userName}</strong>!
            </p>

            <p style="font-size: 15px; margin: 0 0 22px 0; color: ${TOYMART_COLORS.textMuted}; font-family: ${FONT_BODY};">
              No worries — we&apos;ve got you covered. Use the code below to reset your Anime Kido account password.
            </p>

            <!-- OTP BOX -->
            <div style="background: ${TOYMART_COLORS.skyForm}; border: 2px solid ${TOYMART_COLORS.brand}; border-radius: 16px; padding: 30px 20px; text-align: center; margin: 24px 0; box-shadow: 0 8px 24px rgba(47, 104, 110, 0.10);">
              <p style="color: ${TOYMART_COLORS.textSoft}; font-size: 11px; margin: 0 0 10px 0; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 700; font-family: ${FONT_BODY};">
                Your Password Reset Code
              </p>
              <div style="font-size: 44px; letter-spacing: 12px; color: ${TOYMART_COLORS.brand}; margin: 8px 0; font-family: ${FONT_HEADING}; font-weight: 800; line-height: 1.2; padding-left: 12px;">
                ${otp}
              </div>
              <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 12px; margin: 10px 0 0 0; font-family: ${FONT_BODY};">
                Enter this code to reset your password
              </p>
            </div>

            <!-- VALIDITY -->
            <p style="color: ${TOYMART_COLORS.textMuted}; font-size: 15px; line-height: 1.7; font-family: ${FONT_BODY}; margin: 0 0 18px 0;">
              This OTP is valid for <strong style="color: ${TOYMART_COLORS.brand};">10 minutes</strong>.
            </p>

            <!-- SECURITY NOTICE -->
            <div style="background: ${TOYMART_COLORS.peachGlow}; border-left: 4px solid ${TOYMART_COLORS.brand}; padding: 16px 20px; margin: 18px 0; border-radius: 12px; border: 1px solid ${TOYMART_COLORS.brand}1A;">
              <p style="color: ${TOYMART_COLORS.textMuted}; margin: 0; font-size: 14px; line-height: 1.6; font-family: ${FONT_BODY};">
                <strong style="color: ${TOYMART_COLORS.brand};">🔒 Security Notice:</strong>
                If you didn&apos;t request this password reset, please ignore this email. Your account security is important to us.
              </p>
            </div>

            <!-- DIVIDER -->
            <div style="height: 1px; background: linear-gradient(90deg, transparent, ${TOYMART_COLORS.border}, transparent); margin: 24px 0 18px;"></div>

            <!-- SUPPORT BOX -->
            <div style="text-align: center; padding: 18px 20px; background: ${TOYMART_COLORS.mintGlow}; border-radius: 14px; border: 1px solid ${TOYMART_COLORS.success}33;">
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
Hello ${userName},

We received a request to reset your password for your Anime Kido account.

Your password reset OTP is: ${otp}

This OTP is valid for 10 minutes.

If you didn't request this password reset, please ignore this email. Your account security is important to us.

Need help? Contact our support team at: ${from.email}

Warm regards,
The Anime Kido Team

${footerContact.address}
Phone: ${footerContact.phone}
Email: ${from.email}
Visit us at: ${frontendUrl}
    `;

    // Send email using the system email configuration
    const result = await sendEmail(
      email,
      '🧸 Anime Kido — Your Password Reset Code',
      html,
      text,
      'system'
    );

    if (result.success) {
      console.log(`✅ Password reset OTP sent successfully to ${email}`);
      console.log(`📧 Message ID: ${result.messageId}`);
      return true;
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('❌ Password reset email error:', error.message);
    throw error;
  }
};

module.exports = {
  generateOTP,
  sendPasswordResetOTP
};
