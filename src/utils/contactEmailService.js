

// // utils/contactEmailService.js
// const { sendEmail, sendEmailWithOwnerBCC, getFromAddress, getOwnerEmail } = require('./emailService');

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

// const TIMEZONE = 'Asia/Dhaka';

// /**
//  * Format date
//  */
// const formatDate = (dateString) => {
//   const date = new Date(dateString);
//   return date.toLocaleDateString('en-US', {
//     year: 'numeric',
//     month: 'long',
//     day: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//     timeZone: TIMEZONE
//   });
// };

// /**
//  * Send contact form submission emails (customer + admin)
//  * Uses database-stored email settings
//  */
// const sendContactFormEmails = async (formData) => {
//   console.log('📧 Sending contact form emails...');
//   console.log('📧 Customer email:', formData.email);

//   try {
//     const {
//       name,
//       email,
//       phone,
//       subject,
//       message
//     } = formData;

//     if (!email) {
//       throw new Error('Customer email is required');
//     }

//     // Get from address and owner email from database
//     const from = await getFromAddress('system');
//     const ownerEmail = await getOwnerEmail('system');

//     if (!from.email) {
//       throw new Error('System email not configured. Please set up email settings in admin panel.');
//     }

//     const currentDate = formatDate(new Date());
//     const productInterest = subject || 'General Inquiry';

//     // 1. Send confirmation email to CUSTOMER
//     const customerSubject = ` Nishita's Creation - ${productInterest}`;
//     const customerHTML = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <style>
//           body {
//             font-family: 'Raleway', 'Inter', 'Segoe UI', Arial, sans-serif;
//             line-height: 1.6;
//             color: ${NISHITAS_COLORS.textDark};
//             margin: 0;
//             padding: 0;
//             background-color: ${NISHITAS_COLORS.lightBg};
//           }
//           .container {
//             max-width: 600px;
//             margin: 20px auto;
//             background-color: ${NISHITAS_COLORS.white};
//             border-radius: 12px;
//             overflow: hidden;
//             box-shadow: 0 8px 40px rgba(26, 26, 26, 0.08);
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .header {
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             padding: 35px 20px;
//             text-align: center;
//             position: relative;
//           }
//           .header::after {
//             content: '';
//             position: absolute;
//             bottom: 0;
//             left: 0;
//             right: 0;
//             height: 4px;
//             background: linear-gradient(90deg, ${NISHITAS_COLORS.gold}, ${NISHITAS_COLORS.primary}, ${NISHITAS_COLORS.gold});
//           }
//           .header h1 {
//             color: ${NISHITAS_COLORS.white};
//             margin: 0;
//             font-size: 24px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 12px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .header p {
//             color: ${NISHITAS_COLORS.white};
//             margin: 10px 0 0 0;
//             opacity: 0.95;
//             font-size: 13px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 2px;
//           }
//           .content {
//             padding: 30px;
//             text-align: left;
//           }
//           .section-title {
//             font-size: 15px;
//             font-weight: 700;
//             margin: 25px 0 15px 0;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//             color: ${NISHITAS_COLORS.textDark};
//             border-bottom: 2px solid ${NISHITAS_COLORS.border};
//             padding-bottom: 10px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//           }
//           .section-title span:first-child {
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .info-box {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 20px;
//             border-radius: 8px;
//             margin: 15px 0;
//             border-left: 4px solid ${NISHITAS_COLORS.primary};
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .info-row {
//             display: flex;
//             margin-bottom: 12px;
//             border-bottom: 1px solid ${NISHITAS_COLORS.border};
//             padding-bottom: 8px;
//           }
//           .info-row:last-child {
//             border-bottom: none;
//             margin-bottom: 0;
//             padding-bottom: 0;
//           }
//           .info-label {
//             width: 100px;
//             font-weight: 600;
//             color: ${NISHITAS_COLORS.textLight};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .info-value {
//             flex: 1;
//             color: ${NISHITAS_COLORS.textDark};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .message-box {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 20px;
//             border-radius: 8px;
//             margin: 15px 0;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .footer {
//             margin-top: 30px;
//             padding-top: 20px;
//             border-top: 1px solid ${NISHITAS_COLORS.border};
//             text-align: left;
//           }
//           .signature {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 15px 20px;
//             border-radius: 8px;
//             margin-top: 20px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .button {
//             display: inline-block;
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             color: ${NISHITAS_COLORS.white};
//             padding: 12px 30px;
//             text-decoration: none;
//             border-radius: 50px;
//             font-weight: 600;
//             font-size: 14px;
//             margin-top: 10px;
//             box-shadow: 0 4px 15px rgba(207, 27, 52, 0.3);
//             transition: all 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 25px rgba(207, 27, 52, 0.4);
//           }
//           .divider {
//             height: 2px;
//             background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent);
//             margin: 20px 0;
//           }
//         </style>
//       </head>
//       <body>
//         <div class="container">
//           <div class="header">
//             <h1>
//               <span>✦</span>
//               <span>Thank You for Contacting Nishita's Creation</span>
//             </h1>
//             <p>CRAFTED WITH CARE • MADE FOR YOU</p>
//           </div>
          
//           <div class="content">
//             <p style="margin-bottom: 20px; font-size: 16px;">Dear <strong>${name}</strong>,</p>
            
//             <p style="margin-bottom: 20px; font-size: 15px;">
//               Thank you for reaching out to <strong>Nishita's Creation</strong>! We've received your inquiry and our team will get back to you within <strong>24 hours</strong>.
//             </p>

//             <div class="section-title">
//               <span>✦</span>
//               <span>Contact Summary</span>
//             </div>
            
//             <div class="info-box">
//               <div class="info-row">
//                 <div class="info-label">Date:</div>
//                 <div class="info-value">${currentDate}</div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Subject:</div>
//                 <div class="info-value"><strong>${productInterest}</strong></div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Name:</div>
//                 <div class="info-value">${name}</div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Email:</div>
//                 <div class="info-value">${email}</div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Phone:</div>
//                 <div class="info-value">${phone}</div>
//               </div>
//             </div>

//             <div class="section-title">
//               <span>✦</span>
//               <span>Your Message</span>
//             </div>
            
//             <div class="message-box">
//               <p style="margin: 0; white-space: pre-wrap; line-height: 1.8;">${message}</p>
//             </div>

//             <div class="signature">
//               <p style="margin-bottom: 5px; font-size: 15px; font-weight: 700; color: ${NISHITAS_COLORS.primary}; font-family: 'Raleway', 'Inter', sans-serif;">
//                 ✦ What happens next?
//               </p>
//               <p style="margin: 0; font-size: 14px; font-family: 'Raleway', 'Inter', sans-serif;">
//                 1 — Our team will review your inquiry<br>
//                 2 — We'll respond within 24 hours<br>
//                 3 — Thank you for choosing Nishita's Creation
//               </p>
//             </div>

//             <div style="text-align: center; margin: 25px 0 10px;">
//               <a href="${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}/products" 
//                  style="display: inline-block; background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary}); color: #FFFFFF; padding: 12px 30px; text-decoration: none; border-radius: 50px; font-weight: 600; font-size: 14px; box-shadow: 0 4px 15px rgba(207, 27, 52, 0.3); transition: all 0.3s ease; font-family: 'Raleway', 'Inter', sans-serif;">
//                 Browse Our Collection
//               </a>
//             </div>

//             <div class="divider"></div>

//             <div class="footer">
//               <p style="margin-bottom: 5px; font-family: 'Raleway', 'Inter', sans-serif; font-size: 15px;">Warm regards,</p>
//               <p style="margin: 0; font-weight: 700; font-size: 17px; color: ${NISHITAS_COLORS.primary}; font-family: 'Raleway', 'Inter', sans-serif;">
//                 Nishita's Creation
//               </p>
//               <p style="font-size: 12px; color: ${NISHITAS_COLORS.textLight}; margin-top: 15px; font-family: 'Raleway', 'Inter', sans-serif;">
//                 ${from.email}<br>
//                 ${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}
//               </p>
//             </div>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Customer email text version
//     const customerText = `
//       Dear ${name},

//       Thank you for reaching out to Nishita's Creation! We have received your inquiry and our team will get back to you within 24 hours.

//       Contact Summary:
//       Date: ${currentDate}
//       Subject: ${productInterest}
//       Name: ${name}
//       Email: ${email}
//       Phone: ${phone}

//       Your Message:
//       ${message}

//       What happens next?
//       1. Our team will review your inquiry
//       2. We'll respond within 24 hours
//       3. Thank you for choosing Nishita's Creation

//       Warm regards,
//       Nishita's Creation
      
//       Visit us at: ${process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app'}
//     `;

//     // Send customer confirmation email using system email settings
//     const customerResult = await sendEmail(
//       email,
//       customerSubject,
//       customerHTML,
//       customerText,
//       'system'
//     );

//     if (!customerResult.success) {
//       console.warn('⚠️ Customer email failed but continuing:', customerResult.error);
//     } else {
//       console.log('✅ Customer confirmation email sent to:', email, 'Message ID:', customerResult.messageId);
//     }

//     // 2. Send notification email to ADMIN
//     const adminSubject = `New Contact Form Submission - ${name}`;
//     const adminHTML = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <style>
//           body {
//             font-family: 'Raleway', 'Inter', 'Segoe UI', Arial, sans-serif;
//             line-height: 1.6;
//             color: ${NISHITAS_COLORS.textDark};
//             margin: 0;
//             padding: 20px;
//             background-color: ${NISHITAS_COLORS.lightBg};
//           }
//           .container {
//             max-width: 700px;
//             margin: 0 auto;
//             background-color: ${NISHITAS_COLORS.white};
//             border-radius: 12px;
//             overflow: hidden;
//             box-shadow: 0 8px 40px rgba(26, 26, 26, 0.08);
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .header {
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             padding: 30px 30px;
//             text-align: center;
//             position: relative;
//           }
//           .header::after {
//             content: '';
//             position: absolute;
//             bottom: 0;
//             left: 0;
//             right: 0;
//             height: 4px;
//             background: linear-gradient(90deg, ${NISHITAS_COLORS.gold}, ${NISHITAS_COLORS.primary}, ${NISHITAS_COLORS.gold});
//           }
//           .header h1 {
//             color: ${NISHITAS_COLORS.white};
//             margin: 0;
//             font-size: 24px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 10px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .badge {
//             display: inline-block;
//             background: ${NISHITAS_COLORS.white};
//             color: ${NISHITAS_COLORS.primary};
//             padding: 4px 20px;
//             border-radius: 50px;
//             font-size: 12px;
//             font-weight: bold;
//             margin-top: 10px;
//             box-shadow: 0 2px 10px rgba(0,0,0,0.1);
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 1px;
//           }
//           .content {
//             padding: 30px;
//             text-align: left;
//           }
//           .section-title {
//             font-size: 15px;
//             font-weight: 700;
//             margin: 25px 0 15px 0;
//             display: flex;
//             align-items: center;
//             gap: 8px;
//             color: ${NISHITAS_COLORS.textDark};
//             border-bottom: 2px solid ${NISHITAS_COLORS.border};
//             padding-bottom: 10px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             text-transform: uppercase;
//             letter-spacing: 1px;
//           }
//           .section-title span:first-child {
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .info-grid {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 20px;
//             border-radius: 8px;
//             margin: 15px 0;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .info-row {
//             display: flex;
//             margin-bottom: 12px;
//             border-bottom: 1px solid ${NISHITAS_COLORS.border};
//             padding-bottom: 8px;
//           }
//           .info-row:last-child {
//             border-bottom: none;
//             margin-bottom: 0;
//             padding-bottom: 0;
//           }
//           .info-label {
//             width: 100px;
//             font-weight: 600;
//             color: ${NISHITAS_COLORS.textLight};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .info-value {
//             flex: 1;
//             color: ${NISHITAS_COLORS.textDark};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .message-box {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 20px;
//             border-radius: 8px;
//             margin: 20px 0;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .action-buttons {
//             margin: 30px 0;
//             text-align: center;
//           }
//           .button {
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             color: white;
//             padding: 12px 25px;
//             text-decoration: none;
//             border-radius: 50px;
//             display: inline-block;
//             font-weight: 600;
//             font-size: 14px;
//             margin: 0 10px 10px 10px;
//             box-shadow: 0 4px 15px rgba(207, 27, 52, 0.3);
//             transition: all 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 25px rgba(207, 27, 52, 0.4);
//           }
//           .button-outline {
//             background: white;
//             color: ${NISHITAS_COLORS.primary};
//             border: 2px solid ${NISHITAS_COLORS.primary};
//             padding: 10px 23px;
//             text-decoration: none;
//             border-radius: 50px;
//             display: inline-block;
//             font-weight: 600;
//             font-size: 14px;
//             margin: 0 10px 10px 10px;
//             transition: all 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .button-outline:hover {
//             background: ${NISHITAS_COLORS.lightBg};
//             transform: translateY(-2px);
//           }
//           .footer {
//             margin-top: 30px;
//             padding-top: 20px;
//             border-top: 1px solid ${NISHITAS_COLORS.border};
//             text-align: left;
//             font-size: 13px;
//             color: ${NISHITAS_COLORS.textLight};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .divider {
//             height: 2px;
//             background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent);
//             margin: 20px 0;
//           }
//         </style>
//       </head>
//       <body>
//         <div class="container">
//           <div class="header">
//             <h1>
//               <span>✦</span>
//               <span>New Contact Form Submission</span>
//             </h1>
//             <div class="badge">ACTION REQUIRED</div>
//           </div>
          
//           <div class="content">
//             <p style="margin-bottom: 20px; font-size: 15px;">
//               A new inquiry has been submitted on the Nishita's Creation website.
//             </p>

//             <div class="section-title">
//               <span>✦</span>
//               <span>Customer Information</span>
//             </div>
            
//             <div class="info-grid">
//               <div class="info-row">
//                 <div class="info-label">Name:</div>
//                 <div class="info-value"><strong>${name}</strong></div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Email:</div>
//                 <div class="info-value">
//                   <a href="mailto:${email}" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none;">${email}</a>
//                 </div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Phone:</div>
//                 <div class="info-value"><a href="tel:${phone}" style="color: ${NISHITAS_COLORS.primary}; text-decoration: none;">${phone}</a></div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Subject:</div>
//                 <div class="info-value"><strong>${productInterest}</strong></div>
//               </div>
//               <div class="info-row">
//                 <div class="info-label">Submitted:</div>
//                 <div class="info-value">${currentDate}</div>
//               </div>
//             </div>

//             <div class="section-title">
//               <span>✦</span>
//               <span>Customer Message</span>
//             </div>
            
//             <div class="message-box">
//               <p style="margin: 0; white-space: pre-wrap; line-height: 1.8;">${message}</p>
//             </div>

//             <div class="divider"></div>

//             <div class="action-buttons">
//               <a href="mailto:${email}" class="button">Reply to Customer</a>
//               <a href="tel:${phone}" class="button-outline">Call Customer</a>
//             </div>
            
//             <div class="footer">
//               <p style="margin: 0;">
//                 This is an automated notification from the Nishita's Creation contact form.
//                 <span style="color: ${NISHITAS_COLORS.primary}; font-weight: 600;">
//                   Please respond within 24 hours.
//                 </span>
//               </p>
//               <p style="margin-top: 10px; font-size: 12px; color: ${NISHITAS_COLORS.textLight};">
//                 Thank you for being part of the Nishita's Creation community.
//               </p>
//             </div>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Admin email text version
//     const adminText = `
//       New Contact Form Submission

//       A new inquiry has been submitted on the Nishita's Creation website.

//       Customer Information:
//       Name: ${name}
//       Email: ${email}
//       Phone: ${phone}
//       Subject: ${productInterest}
//       Submitted: ${currentDate}

//       Customer Message:
//       ${message}

//       Please respond within 24 hours.
//     `;

//     // Send admin notification email using system email settings
//     const adminResult = await sendEmail(
//       ownerEmail,
//       adminSubject,
//       adminHTML,
//       adminText,
//       'system'
//     );

//     if (!adminResult.success) {
//       console.warn('⚠️ Admin email failed but continuing:', adminResult.error);
//     } else {
//       console.log('✅ Admin notification email sent to:', ownerEmail, 'Message ID:', adminResult.messageId);
//     }

//     // Return success if at least one email was sent
//     if (customerResult.success || adminResult.success) {
//       return { success: true };
//     } else {
//       return { 
//         success: false, 
//         error: 'Failed to send emails. Please check email configuration.' 
//       };
//     }
//   } catch (error) {
//     console.error('❌ Contact form email error:', error.message);
//     return { success: false, error: error.message };
//   }
// };

// module.exports = {
//   sendContactFormEmails
// };


// utils/contactEmailService.js
const { sendEmail, getFromAddress, getOwnerEmail } = require('./emailService');

// ============================================================
// TOYMART BRAND TOKENS  (mirrors components/contact/ContactClient.jsx)
// ============================================================
const TOYMART_COLORS = {
  brand: '#2f686e',        // Primary teal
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
  success: '#406657',
  danger: '#BA1A1A',
  star: '#DCBF00',
};

const FONT_HEADING = "'Poppins', 'Inter', 'Segoe UI', Arial, sans-serif";
const FONT_BODY = "'Inter', -apple-system, 'Segoe UI', Arial, sans-serif";

const TIMEZONE = 'Asia/Dhaka';

/**
 * Format date
 */
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: TIMEZONE,
  });
};

/**
 * Send contact form submission emails (customer + admin)
 * Uses database-stored email settings
 */
const sendContactFormEmails = async (formData) => {
  console.log('📧 Sending contact form emails...');
  console.log('📧 Customer email:', formData.email);

  try {
    const { name, email, phone, subject, message } = formData;

    if (!email) {
      throw new Error('Customer email is required');
    }

    // Get from address and owner email from database
    const from = await getFromAddress('system');
    const ownerEmail = await getOwnerEmail('system');

    if (!from.email) {
      throw new Error(
        'System email not configured. Please set up email settings in admin panel.'
      );
    }

    const currentDate = formatDate(new Date());
    const productInterest = subject || 'General Inquiry';
    const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';

    // ============================================================
    // 1. CUSTOMER CONFIRMATION EMAIL
    // ============================================================
    const customerSubject = `🧸 ToyMart — We got your message (${productInterest})`;

    const customerHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ToyMart — We got your message</title>
        <style>
          body {
            font-family: ${FONT_BODY};
            line-height: 1.6;
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            padding: 0;
            background-color: ${TOYMART_COLORS.skyGlow};
          }
          .container {
            max-width: 600px;
            margin: 24px auto;
            background-color: ${TOYMART_COLORS.white};
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 12px 40px rgba(47, 104, 110, 0.12);
            border: 1px solid ${TOYMART_COLORS.border};
          }
          .header {
            background: linear-gradient(135deg, ${TOYMART_COLORS.skyGlow} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%);
            padding: 36px 24px 28px;
            text-align: center;
            position: relative;
          }
          .header::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 6px;
            background: linear-gradient(90deg, ${TOYMART_COLORS.mintGlow}, ${TOYMART_COLORS.sunnyGlow}, ${TOYMART_COLORS.brand});
          }
          .badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: ${TOYMART_COLORS.white};
            color: ${TOYMART_COLORS.brand};
            border: 1px solid ${TOYMART_COLORS.brand}66;
            padding: 6px 16px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-bottom: 14px;
            font-family: ${FONT_BODY};
          }
          .header h1 {
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            font-size: 26px;
            font-weight: 800;
            font-family: ${FONT_HEADING};
            line-height: 1.25;
          }
          .header h1 .hl {
            display: inline-block;
            background: ${TOYMART_COLORS.sunnyGlow};
            color: #5B4E00;
            padding: 2px 10px;
            border-radius: 8px;
          }
          .header p {
            color: ${TOYMART_COLORS.textMuted};
            margin: 12px 0 0 0;
            font-size: 13px;
            font-family: ${FONT_BODY};
          }
          .content {
            padding: 30px 30px 20px;
            text-align: left;
          }
          .greeting {
            font-size: 16px;
            margin: 0 0 14px 0;
            color: ${TOYMART_COLORS.textPrimary};
            font-family: ${FONT_BODY};
          }
          .lead {
            font-size: 15px;
            margin: 0 0 22px 0;
            color: ${TOYMART_COLORS.textMuted};
            font-family: ${FONT_BODY};
          }
          .lead strong { color: ${TOYMART_COLORS.textPrimary}; }
          .section-title {
            font-size: 13px;
            font-weight: 800;
            margin: 26px 0 14px 0;
            display: flex;
            align-items: center;
            gap: 10px;
            color: ${TOYMART_COLORS.textPrimary};
            font-family: ${FONT_HEADING};
            text-transform: uppercase;
            letter-spacing: 0.08em;
            padding-bottom: 10px;
            border-bottom: 2px solid ${TOYMART_COLORS.border};
          }
          .section-title .dot {
            display: inline-block;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: ${TOYMART_COLORS.brand};
          }
          .info-box {
            background: ${TOYMART_COLORS.skyForm};
            padding: 18px 20px;
            border-radius: 14px;
            margin: 14px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
          }
          .info-row {
            display: flex;
            margin-bottom: 12px;
            padding-bottom: 10px;
            border-bottom: 1px dashed ${TOYMART_COLORS.border};
          }
          .info-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }
          .info-label {
            width: 110px;
            font-weight: 700;
            color: ${TOYMART_COLORS.textSoft};
            font-family: ${FONT_BODY};
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }
          .info-value {
            flex: 1;
            color: ${TOYMART_COLORS.textPrimary};
            font-family: ${FONT_BODY};
            font-size: 14px;
            font-weight: 500;
          }
          .message-box {
            background: ${TOYMART_COLORS.peachGlow};
            padding: 18px 20px;
            border-radius: 14px;
            margin: 14px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
            font-size: 14px;
            color: ${TOYMART_COLORS.textPrimary};
            white-space: pre-wrap;
            line-height: 1.75;
            font-family: ${FONT_BODY};
          }
          .next-steps {
            background: ${TOYMART_COLORS.mintGlow};
            padding: 18px 20px;
            border-radius: 14px;
            margin: 22px 0 10px;
            border: 1px solid ${TOYMART_COLORS.success}33;
          }
          .next-steps h3 {
            margin: 0 0 10px 0;
            font-size: 14px;
            font-weight: 800;
            color: ${TOYMART_COLORS.success};
            font-family: ${FONT_HEADING};
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .next-steps ol {
            margin: 0;
            padding-left: 20px;
            color: ${TOYMART_COLORS.textPrimary};
            font-size: 14px;
            line-height: 1.9;
            font-family: ${FONT_BODY};
          }
          .cta-wrap {
            text-align: center;
            margin: 28px 0 10px;
          }
          .cta {
            display: inline-block;
            background: ${TOYMART_COLORS.brand};
            color: #FFFFFF !important;
            padding: 13px 32px;
            text-decoration: none;
            border-radius: 999px;
            font-weight: 700;
            font-size: 14px;
            box-shadow: 0 8px 20px rgba(47, 104, 110, 0.28);
            font-family: ${FONT_BODY};
          }
          .cta a, .cta:link, .cta:visited {
            color: #FFFFFF !important;
            text-decoration: none;
          }
          .divider {
            height: 1px;
            background: linear-gradient(90deg, transparent, ${TOYMART_COLORS.border}, transparent);
            margin: 26px 0 18px;
          }
          .footer {
            padding: 0 30px 30px;
            text-align: left;
          }
          .footer p { margin: 0; font-family: ${FONT_BODY}; }
          .sign-name {
            font-size: 17px;
            font-weight: 800;
            color: ${TOYMART_COLORS.brand};
            font-family: ${FONT_HEADING};
            margin-top: 2px;
          }
          .footer-small {
            font-size: 12px;
            color: ${TOYMART_COLORS.textSoft};
            margin-top: 14px;
            line-height: 1.7;
          }
          .footer-small a { color: ${TOYMART_COLORS.brand}; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">

          <!-- HEADER -->
          <div class="header">
            <div class="badge">
              <span>★</span>
              <span>We're here to help!</span>
            </div>
            <h1>Message received,<br><span class="hl">${name.split(' ')[0] || name}</span> 🧸</h1>
            <p>Thank you for reaching out to ToyMart</p>
          </div>

          <!-- CONTENT -->
          <div class="content">
            <p class="greeting">Dear <strong>${name}</strong>,</p>
            <p class="lead">
              We've received your inquiry and our team will get back to you within
              <strong>24 hours</strong>. Your little one's happiness is our priority — we'll make sure
              your question is answered with care.
            </p>

            <!-- SUMMARY -->
            <div class="section-title">
              <span class="dot"></span>
              <span>Contact Summary</span>
            </div>

            <div class="info-box">
              <div class="info-row">
                <div class="info-label">Date</div>
                <div class="info-value">${currentDate}</div>
              </div>
              <div class="info-row">
                <div class="info-label">Subject</div>
                <div class="info-value"><strong>${productInterest}</strong></div>
              </div>
              <div class="info-row">
                <div class="info-label">Name</div>
                <div class="info-value">${name}</div>
              </div>
              <div class="info-row">
                <div class="info-label">Email</div>
                <div class="info-value">${email}</div>
              </div>
              <div class="info-row">
                <div class="info-label">Phone</div>
                <div class="info-value">${phone}</div>
              </div>
            </div>

            <!-- MESSAGE -->
            <div class="section-title">
              <span class="dot"></span>
              <span>Your Message</span>
            </div>

            <div class="message-box">${message}</div>

            <!-- NEXT STEPS -->
            <div class="next-steps">
              <h3>✦ What happens next?</h3>
              <ol>
                <li>Our team reviews your inquiry carefully</li>
                <li>We reply within 24 hours — usually much sooner</li>
                <li>We help you find the perfect toy for your little one</li>
              </ol>
            </div>

            <!-- CTA -->
            <div class="cta-wrap">
              <a href="${frontendUrl}/products" class="cta" style="color:#FFFFFF !important; text-decoration:none;">Explore Our Toys →</a>
            </div>

            <div class="divider"></div>
          </div>

          <!-- FOOTER -->
          <div class="footer">
            <p>Warm regards,</p>
            <p class="sign-name">The ToyMart Team</p>
            <p class="footer-small">
              📍 Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh<br>
              📞 01747-708644 &nbsp;•&nbsp; ✉️ ${from.email}<br>
              <a href="${frontendUrl}">${frontendUrl}</a>
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    const customerText = `
Dear ${name},

Thank you for reaching out to ToyMart! We've received your inquiry and our team
will get back to you within 24 hours.

Contact Summary:
- Date: ${currentDate}
- Subject: ${productInterest}
- Name: ${name}
- Email: ${email}
- Phone: ${phone}

Your Message:
${message}

What happens next?
1. Our team reviews your inquiry carefully
2. We reply within 24 hours — usually much sooner
3. We help you find the perfect toy for your little one

Warm regards,
The ToyMart Team

Rayerbag, Kodomtoli, Jatrabari, Dhaka, Bangladesh
Phone: 01747-708644
Email: ${from.email}
Visit us at: ${frontendUrl}/products
    `;

    // Send customer confirmation email using system email settings
    const customerResult = await sendEmail(
      email,
      customerSubject,
      customerHTML,
      customerText,
      'system'
    );

    if (!customerResult.success) {
      console.warn('⚠️ Customer email failed but continuing:', customerResult.error);
    } else {
      console.log(
        '✅ Customer confirmation email sent to:',
        email,
        'Message ID:',
        customerResult.messageId
      );
    }

    // ============================================================
    // 2. ADMIN NOTIFICATION EMAIL
    // ============================================================
    const adminSubject = `🧸 New Contact Form Submission — ${name}`;

    const adminHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission — ToyMart</title>
        <style>
          body {
            font-family: ${FONT_BODY};
            line-height: 1.6;
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            padding: 24px;
            background-color: ${TOYMART_COLORS.skyGlow};
          }
          .container {
            max-width: 700px;
            margin: 0 auto;
            background-color: ${TOYMART_COLORS.white};
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 12px 40px rgba(47, 104, 110, 0.12);
            border: 1px solid ${TOYMART_COLORS.border};
          }
          .header {
            background: linear-gradient(135deg, ${TOYMART_COLORS.skyGlow} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%);
            padding: 32px 30px 26px;
            text-align: center;
            position: relative;
          }
          .header::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 6px;
            background: linear-gradient(90deg, ${TOYMART_COLORS.mintGlow}, ${TOYMART_COLORS.sunnyGlow}, ${TOYMART_COLORS.brand});
          }
          .header h1 {
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            font-size: 24px;
            font-weight: 800;
            font-family: ${FONT_HEADING};
          }
          .badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background: ${TOYMART_COLORS.sunnyGlow};
            color: #5B4E00;
            padding: 5px 18px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            margin-top: 12px;
            font-family: ${FONT_BODY};
            box-shadow: 0 2px 8px rgba(220, 191, 0, 0.25);
          }
          .content {
            padding: 30px;
            text-align: left;
          }
          .lead {
            font-size: 15px;
            margin: 0 0 4px 0;
            color: ${TOYMART_COLORS.textMuted};
            font-family: ${FONT_BODY};
          }
          .section-title {
            font-size: 13px;
            font-weight: 800;
            margin: 26px 0 14px 0;
            display: flex;
            align-items: center;
            gap: 10px;
            color: ${TOYMART_COLORS.textPrimary};
            font-family: ${FONT_HEADING};
            text-transform: uppercase;
            letter-spacing: 0.08em;
            padding-bottom: 10px;
            border-bottom: 2px solid ${TOYMART_COLORS.border};
          }
          .section-title .dot {
            display: inline-block;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: ${TOYMART_COLORS.brand};
          }
          .info-grid {
            background: ${TOYMART_COLORS.skyForm};
            padding: 18px 20px;
            border-radius: 14px;
            margin: 14px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
          }
          .info-row {
            display: flex;
            margin-bottom: 12px;
            padding-bottom: 10px;
            border-bottom: 1px dashed ${TOYMART_COLORS.border};
          }
          .info-row:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }
          .info-label {
            width: 110px;
            font-weight: 700;
            color: ${TOYMART_COLORS.textSoft};
            font-family: ${FONT_BODY};
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }
          .info-value {
            flex: 1;
            color: ${TOYMART_COLORS.textPrimary};
            font-family: ${FONT_BODY};
            font-size: 14px;
            font-weight: 500;
          }
          .info-value a { color: ${TOYMART_COLORS.brand}; text-decoration: none; font-weight: 600; }
          .message-box {
            background: ${TOYMART_COLORS.peachGlow};
            padding: 18px 20px;
            border-radius: 14px;
            margin: 14px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
            font-size: 14px;
            color: ${TOYMART_COLORS.textPrimary};
            white-space: pre-wrap;
            line-height: 1.75;
            font-family: ${FONT_BODY};
          }
          .action-buttons {
            margin: 30px 0 8px;
            text-align: center;
          }
          .button {
            background: ${TOYMART_COLORS.brand};
            color: #FFFFFF !important;
            padding: 13px 28px;
            text-decoration: none;
            border-radius: 999px;
            display: inline-block;
            font-weight: 700;
            font-size: 14px;
            margin: 0 8px 10px;
            box-shadow: 0 8px 20px rgba(47, 104, 110, 0.28);
            font-family: ${FONT_BODY};
          }
          .button a, .button:link, .button:visited {
            color: #FFFFFF !important;
            text-decoration: none;
          }
          .button-outline {
            background: ${TOYMART_COLORS.white};
            color: ${TOYMART_COLORS.brand} !important;
            border: 2px solid ${TOYMART_COLORS.brand}4D;
            padding: 11px 26px;
            text-decoration: none;
            border-radius: 999px;
            display: inline-block;
            font-weight: 700;
            font-size: 14px;
            margin: 0 8px 10px;
            font-family: ${FONT_BODY};
          }
          .button-outline a, .button-outline:link, .button-outline:visited {
            color: ${TOYMART_COLORS.brand} !important;
            text-decoration: none;
          }
          .divider {
            height: 1px;
            background: linear-gradient(90deg, transparent, ${TOYMART_COLORS.border}, transparent);
            margin: 24px 0;
          }
          .footer {
            padding: 0 30px 30px;
            text-align: left;
            font-size: 13px;
            color: ${TOYMART_COLORS.textMuted};
            font-family: ${FONT_BODY};
          }
          .footer .urgent {
            color: ${TOYMART_COLORS.brand};
            font-weight: 700;
          }
          .footer-small {
            font-size: 12px;
            color: ${TOYMART_COLORS.textSoft};
            margin-top: 10px;
          }
        </style>
      </head>
      <body>
        <div class="container">

          <!-- HEADER -->
          <div class="header">
            <h1>New Contact Form Submission</h1>
            <div class="badge">✦ Action Required</div>
          </div>

          <!-- CONTENT -->
          <div class="content">
            <p class="lead">
              A new inquiry has been submitted on the <strong>ToyMart</strong> website.
            </p>

            <!-- CUSTOMER INFO -->
            <div class="section-title">
              <span class="dot"></span>
              <span>Customer Information</span>
            </div>

            <div class="info-grid">
              <div class="info-row">
                <div class="info-label">Name</div>
                <div class="info-value"><strong>${name}</strong></div>
              </div>
              <div class="info-row">
                <div class="info-label">Email</div>
                <div class="info-value"><a href="mailto:${email}">${email}</a></div>
              </div>
              <div class="info-row">
                <div class="info-label">Phone</div>
                <div class="info-value"><a href="tel:${phone}">${phone}</a></div>
              </div>
              <div class="info-row">
                <div class="info-label">Subject</div>
                <div class="info-value"><strong>${productInterest}</strong></div>
              </div>
              <div class="info-row">
                <div class="info-label">Submitted</div>
                <div class="info-value">${currentDate}</div>
              </div>
            </div>

            <!-- MESSAGE -->
            <div class="section-title">
              <span class="dot"></span>
              <span>Customer Message</span>
            </div>

            <div class="message-box">${message}</div>

            <!-- ACTIONS -->
            <div class="divider"></div>

            <div class="action-buttons">
              <a href="mailto:${email}" class="button" style="color:#FFFFFF !important; text-decoration:none;">Reply to Customer</a>
              <a href="tel:${phone}" class="button-outline" style="color:${TOYMART_COLORS.brand} !important; text-decoration:none;">Call Customer</a>
            </div>
          </div>

          <!-- FOOTER -->
          <div class="footer">
            <p style="margin: 0;">
              This is an automated notification from the ToyMart contact form.
              <span class="urgent">Please respond within 24 hours.</span>
            </p>
            <p class="footer-small">
              Thank you for being part of the ToyMart family. 🧸
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    const adminText = `
New Contact Form Submission — ToyMart

A new inquiry has been submitted on the ToyMart website.

Customer Information:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Subject: ${productInterest}
- Submitted: ${currentDate}

Customer Message:
${message}

Actions:
- Reply to customer: mailto:${email}
- Call customer: tel:${phone}

This is an automated notification from the ToyMart contact form.
Please respond within 24 hours.
    `;

    // Send admin notification email using system email settings
    // (sendEmailWithOwnerBCC is not exported by emailService.js → using sendEmail)
    const adminResult = await sendEmail(
      ownerEmail,
      adminSubject,
      adminHTML,
      adminText,
      'system'
    );

    if (!adminResult.success) {
      console.warn('⚠️ Admin notification email failed:', adminResult.error);
    } else {
      console.log('✅ Admin notification email sent. Message ID:', adminResult.messageId);
    }

    return {
      success: true,
      customerEmailSent: customerResult.success,
      adminEmailSent: adminResult.success,
      message: 'Contact form emails processed',
    };
  } catch (error) {
    console.error('❌ Contact form email error:', error);
    throw error;
  }
};

module.exports = {
  sendContactFormEmails,
};