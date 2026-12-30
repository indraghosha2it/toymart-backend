// // utils/welcomeEmailService.js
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

// /**
//  * Send welcome email to newly registered customer (Regular Signup)
//  * @param {string} email - Customer email
//  * @param {string} name - Customer name (contactPerson)
//  */
// const sendWelcomeEmail = async (email, name) => {
//   console.log('ðŸ“§ Sending welcome email to:', email);
  
//   try {
//     // Get from address from database settings (system type)
//     const from = await getFromAddress('system');
    
//     if (!from.email) {
//       throw new Error('System email not configured. Please set up email settings in admin panel.');
//     }

//     const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';
//     const currentYear = new Date().getFullYear();

//     const htmlContent = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <style>
//           @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap');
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
//             padding: 40px 20px 35px;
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
//             font-size: 26px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 12px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 1px;
//           }
//           .header h1 span:first-child {
//             font-size: 28px;
//             color: ${NISHITAS_COLORS.white};
//           }
//           .header .subtitle {
//             color: rgba(255,255,255,0.9);
//             margin: 10px 0 0;
//             font-size: 12px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 3px;
//             text-transform: uppercase;
//           }
//           .content {
//             padding: 35px 30px;
//             text-align: left;
//           }
//           .welcome-message {
//             font-size: 15px;
//             margin-bottom: 25px;
//             color: ${NISHITAS_COLORS.textLight};
//           }
//           .welcome-message strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .welcome-message .highlight {
//             color: ${NISHITAS_COLORS.primary};
//             font-weight: 700;
//           }
//           .benefits-box {
//             background: ${NISHITAS_COLORS.lightBg};
//             border-left: 4px solid ${NISHITAS_COLORS.primary};
//             padding: 20px 25px;
//             margin: 25px 0;
//             border-radius: 10px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .benefits-box h3 {
//             margin: 0 0 15px 0;
//             color: ${NISHITAS_COLORS.textDark};
//             display: flex;
//             align-items: center;
//             gap: 8px;
//             font-size: 15px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 0.5px;
//           }
//           .benefits-box h3 span:first-child {
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .benefits-list {
//             list-style: none;
//             padding: 0;
//             margin: 0;
//           }
//           .benefits-list li {
//             padding: 10px 0;
//             display: flex;
//             align-items: center;
//             gap: 14px;
//             border-bottom: 1px solid ${NISHITAS_COLORS.border};
//             color: ${NISHITAS_COLORS.textLight};
//             font-size: 14px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .benefits-list li:last-child {
//             border-bottom: none;
//           }
//           .benefits-list li span:first-child {
//             font-size: 16px;
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .benefits-list li strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .btn-primary {
//             display: inline-block;
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             color: #FFFFFF !important;
//             padding: 14px 40px;
//             text-decoration: none;
//             border-radius: 50px;
//             font-weight: 600;
//             margin: 20px 0;
//             text-align: center;
//             font-size: 14px;
//             letter-spacing: 0.5px;
//             box-shadow: 0 4px 20px rgba(207, 27, 52, 0.3);
//             transition: all 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .btn-primary:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 30px rgba(207, 27, 52, 0.4);
//           }
//           .footer {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 25px;
//             text-align: center;
//             font-size: 12px;
//             color: ${NISHITAS_COLORS.textLight};
//             border-top: 1px solid ${NISHITAS_COLORS.border};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .social-links {
//             margin: 15px 0;
//           }
//           .social-links a {
//             color: ${NISHITAS_COLORS.primary};
//             text-decoration: none;
//             margin: 0 12px;
//             font-weight: 600;
//             font-size: 13px;
//             transition: color 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .social-links a:hover {
//             color: ${NISHITAS_COLORS.secondary};
//           }
//           .support-box {
//             margin-top: 25px;
//             padding: 20px 25px;
//             background: ${NISHITAS_COLORS.lightBg};
//             border-radius: 10px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .support-box p {
//             color: ${NISHITAS_COLORS.textLight};
//             margin: 0 0 10px 0;
//             font-size: 14px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .support-box a {
//             color: ${NISHITAS_COLORS.primary};
//             text-decoration: none;
//             font-weight: 500;
//             transition: color 0.3s ease;
//           }
//           .support-box a:hover {
//             color: ${NISHITAS_COLORS.secondary};
//           }
//           .support-box strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .divider {
//             height: 2px;
//             background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent);
//             margin: 20px 0;
//           }
//           .footer-links a {
//             color: ${NISHITAS_COLORS.textLight};
//             text-decoration: none;
//             margin: 0 8px;
//             transition: color 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .footer-links a:hover {
//             color: ${NISHITAS_COLORS.primary};
//           }
//         </style>
//       </head>
//       <body>
//         <div class="container">
//           <div class="header">
//             <h1>
//               <span>âœ¦</span>
//               <span>Welcome to Nishita's Creation</span>
//               <span>âœ¦</span>
//             </h1>
//             <p class="subtitle">Crafted With Care</p>
//           </div>
          
//           <div class="content">
//             <div class="welcome-message">
//               <p>Dear <strong>${name}</strong>,</p>
//               <p><span class="highlight">Welcome to the Nishita's Creation family!</span> We're delighted to have you with us.</p>
//               <p>Your account has been successfully created and verified. Get ready to explore our curated collection of beauty, skincare, and lifestyle essentials.</p>
//             </div>
            
//             <div class="benefits-box">
//               <h3>
//                 <span>âœ¦</span>
//                 <span>What Awaits You at Nishita's Creation</span>
//               </h3>
//               <ul class="benefits-list">
//                 <li><span>âœ¦</span> <span><strong>Curated Products</strong> â€” Beauty, skincare, and lifestyle essentials</span></li>
//                 <li><span>âœ¦</span> <span><strong>Genuine Quality</strong> â€” 100% authentic products, sourced with care</span></li>
//                 <li><span>âœ¦</span> <span><strong>Fast Delivery</strong> â€” Quick, reliable shipping across Bangladesh</span></li>
//                 <li><span>âœ¦</span> <span><strong>Personal Support</strong> â€” Our team is here to help you</span></li>
//                 <li><span>âœ¦</span> <span><strong>Member Offers</strong> â€” Exclusive deals for our community</span></li>
//               </ul>
//             </div>
            
//             <div style="text-align: center;">
//               <a href="${frontendUrl}/customer/dashboard" class="btn-primary" style="color: #FFFFFF !important; text-decoration: none; display: inline-block; padding: 14px 40px; background: linear-gradient(135deg, #a81428, #CF1B34); border-radius: 50px; font-weight: 600; font-size: 14px; letter-spacing: 0.5px; box-shadow: 0 4px 20px rgba(207, 27, 52, 0.3); font-family: 'Raleway', 'Inter', sans-serif;">
//                 Go to Your Dashboard â†’
//               </a>
//             </div>
            
//             <div class="divider"></div>
            
//             <div class="support-box">
//               <p><strong>Need Help?</strong></p>
//               <p>Our team is here for you.</p>
//               <p style="margin: 10px 0 0 0;">
//                 <a href="mailto:${from.email}">${from.email}</a><br>
//                 +880 1234 567890
//               </p>
//             </div>
//           </div>
          
//           <div class="footer">
//             <p style="margin: 5px 0;">&copy; ${currentYear} Nishita's Creation. All rights reserved.</p>
//             <p style="margin: 5px 0; color: ${NISHITAS_COLORS.primary};">
//               Crafted with care for those who value quality.
//             </p>
//             <div class="footer-links">
//               <a href="${frontendUrl}/privacy">Privacy Policy</a> | 
//               <a href="${frontendUrl}/terms">Terms of Service</a>
//             </div>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Send email using system configuration
//     const result = await sendEmail(
//       email,
//       `Welcome to Nishita's Creation, ${name}!`,
//       htmlContent,
//       null,
//       'system'
//     );

//     if (result.success) {
//       console.log('âœ… Welcome email sent to:', email, 'Message ID:', result.messageId);
//       return { success: true, messageId: result.messageId };
//     } else {
//       throw new Error(result.error);
//     }
//   } catch (error) {
//     console.error('âŒ Welcome email error:', error.message);
//     return { success: false, error: error.message };
//   }
// };

// /**
//  * Send welcome email for Google signup users
//  * @param {string} email - Customer email
//  * @param {string} name - Customer name
//  * @param {boolean} requiresProfileCompletion - Whether profile needs completion
//  */
// const sendGoogleWelcomeEmail = async (email, name, requiresProfileCompletion = true) => {
//   console.log('ðŸ“§ Sending Google welcome email to:', email);
  
//   try {
//     // Get from address from database settings (system type)
//     const from = await getFromAddress('system');
    
//     if (!from.email) {
//       throw new Error('System email not configured. Please set up email settings in admin panel.');
//     }

//     const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';
//     const currentYear = new Date().getFullYear();

//     const profileNote = requiresProfileCompletion ? `
//       <div style="margin: 25px 0; padding: 20px 25px; background: ${NISHITAS_COLORS.lightBg}; border-left: 4px solid ${NISHITAS_COLORS.primary}; border-radius: 10px; border: 1px solid ${NISHITAS_COLORS.border};">
//         <h3 style="margin: 0 0 10px 0; color: ${NISHITAS_COLORS.textDark}; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 700; font-family: 'Raleway', 'Inter', sans-serif; letter-spacing: 0.5px;">
//           <span style="color: ${NISHITAS_COLORS.primary};">âœ¦</span>
//           <span>Complete Your Profile</span>
//         </h3>
//         <p style="margin: 0; font-size: 14px; color: ${NISHITAS_COLORS.textLight}; font-family: 'Raleway', 'Inter', sans-serif;">Please visit your dashboard to complete your profile information so we can personalize your experience and serve you better.</p>
//       </div>
//     ` : '';

//     const htmlContent = `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <style>
//           @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700&display=swap');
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
//             padding: 40px 20px 35px;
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
//             font-size: 26px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             gap: 12px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 1px;
//           }
//           .header h1 span:first-child {
//             font-size: 28px;
//             color: ${NISHITAS_COLORS.white};
//           }
//           .header .subtitle {
//             color: rgba(255,255,255,0.9);
//             margin: 10px 0 0;
//             font-size: 12px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 3px;
//             text-transform: uppercase;
//           }
//           .content {
//             padding: 35px 30px;
//             text-align: left;
//           }
//           .welcome-message {
//             font-size: 15px;
//             margin-bottom: 25px;
//             color: ${NISHITAS_COLORS.textLight};
//           }
//           .welcome-message strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .welcome-message .highlight {
//             color: ${NISHITAS_COLORS.primary};
//             font-weight: 700;
//           }
//           .google-badge {
//             display: inline-flex;
//             align-items: center;
//             gap: 10px;
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 10px 20px;
//             border-radius: 50px;
//             font-size: 13px;
//             margin: 10px 0 15px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//             color: ${NISHITAS_COLORS.textLight};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .google-badge strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .benefits-box {
//             background: ${NISHITAS_COLORS.lightBg};
//             border-left: 4px solid ${NISHITAS_COLORS.primary};
//             padding: 20px 25px;
//             margin: 25px 0;
//             border-radius: 10px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .benefits-box h3 {
//             margin: 0 0 15px 0;
//             color: ${NISHITAS_COLORS.textDark};
//             display: flex;
//             align-items: center;
//             gap: 8px;
//             font-size: 15px;
//             font-weight: 700;
//             font-family: 'Raleway', 'Inter', sans-serif;
//             letter-spacing: 0.5px;
//           }
//           .benefits-box h3 span:first-child {
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .benefits-list {
//             list-style: none;
//             padding: 0;
//             margin: 0;
//           }
//           .benefits-list li {
//             padding: 10px 0;
//             display: flex;
//             align-items: center;
//             gap: 14px;
//             border-bottom: 1px solid ${NISHITAS_COLORS.border};
//             color: ${NISHITAS_COLORS.textLight};
//             font-size: 14px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .benefits-list li:last-child {
//             border-bottom: none;
//           }
//           .benefits-list li span:first-child {
//             font-size: 16px;
//             color: ${NISHITAS_COLORS.primary};
//           }
//           .benefits-list li strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .btn-primary {
//             display: inline-block;
//             background: linear-gradient(135deg, ${NISHITAS_COLORS.secondary}, ${NISHITAS_COLORS.primary});
//             color: #FFFFFF !important;
//             padding: 14px 40px;
//             text-decoration: none;
//             border-radius: 50px;
//             font-weight: 600;
//             margin: 20px 0;
//             text-align: center;
//             font-size: 14px;
//             letter-spacing: 0.5px;
//             box-shadow: 0 4px 20px rgba(207, 27, 52, 0.3);
//             transition: all 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .btn-primary:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 30px rgba(207, 27, 52, 0.4);
//           }
//           .footer {
//             background: ${NISHITAS_COLORS.lightBg};
//             padding: 25px;
//             text-align: center;
//             font-size: 12px;
//             color: ${NISHITAS_COLORS.textLight};
//             border-top: 1px solid ${NISHITAS_COLORS.border};
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .social-links {
//             margin: 15px 0;
//           }
//           .social-links a {
//             color: ${NISHITAS_COLORS.primary};
//             text-decoration: none;
//             margin: 0 12px;
//             font-weight: 600;
//             font-size: 13px;
//             transition: color 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .social-links a:hover {
//             color: ${NISHITAS_COLORS.secondary};
//           }
//           .support-box {
//             margin-top: 25px;
//             padding: 20px 25px;
//             background: ${NISHITAS_COLORS.lightBg};
//             border-radius: 10px;
//             border: 1px solid ${NISHITAS_COLORS.border};
//           }
//           .support-box p {
//             color: ${NISHITAS_COLORS.textLight};
//             margin: 0 0 10px 0;
//             font-size: 14px;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .support-box a {
//             color: ${NISHITAS_COLORS.primary};
//             text-decoration: none;
//             font-weight: 500;
//             transition: color 0.3s ease;
//           }
//           .support-box a:hover {
//             color: ${NISHITAS_COLORS.secondary};
//           }
//           .support-box strong {
//             color: ${NISHITAS_COLORS.textDark};
//           }
//           .divider {
//             height: 2px;
//             background: linear-gradient(90deg, transparent, ${NISHITAS_COLORS.border}, transparent);
//             margin: 20px 0;
//           }
//           .footer-links a {
//             color: ${NISHITAS_COLORS.textLight};
//             text-decoration: none;
//             margin: 0 8px;
//             transition: color 0.3s ease;
//             font-family: 'Raleway', 'Inter', sans-serif;
//           }
//           .footer-links a:hover {
//             color: ${NISHITAS_COLORS.primary};
//           }
//         </style>
//       </head>
//       <body>
//         <div class="container">
//           <div class="header">
//             <h1>
//               <span>âœ¦</span>
//               <span>Welcome to Nishita's Creation</span>
//               <span>âœ¦</span>
//             </h1>
//             <p class="subtitle">Crafted With Care</p>
//           </div>
          
//           <div class="content">
//             <div class="welcome-message">
//               <p>Dear <strong>${name}</strong>,</p>
//               <div class="google-badge">
//                 <span style="color: ${NISHITAS_COLORS.primary};">âœ¦</span>
//                 <span>You've signed up with <strong>Google</strong></span>
//               </div>
//               <p><span class="highlight">Welcome to the Nishita's Creation family!</span> We're so glad you've joined us.</p>
//               <p>Your account has been successfully created with Google Sign-In. Get ready to explore our curated collection.</p>
//             </div>
            
//             ${profileNote}
            
//             <div class="benefits-box">
//               <h3>
//                 <span>âœ¦</span>
//                 <span>Your Nishita's Creation Benefits</span>
//               </h3>
//               <ul class="benefits-list">
//                 <li><span>âœ¦</span> <span><strong>Curated Products</strong> â€” Beauty, skincare, and lifestyle essentials</span></li>
//                 <li><span>âœ¦</span> <span><strong>Genuine Quality</strong> â€” 100% authentic products, sourced with care</span></li>
//                 <li><span>âœ¦</span> <span><strong>Fast Delivery</strong> â€” Quick, reliable shipping across Bangladesh</span></li>
//                 <li><span>âœ¦</span> <span><strong>Personal Support</strong> â€” Our team is here to help you</span></li>
//                 <li><span>âœ¦</span> <span><strong>Member Offers</strong> â€” Exclusive deals for our community</span></li>
//               </ul>
//             </div>
            
//             <div style="text-align: center;">
//               <a href="${frontendUrl}/customer/dashboard" class="btn-primary" style="color: #FFFFFF !important; text-decoration: none; display: inline-block; padding: 14px 40px; background: linear-gradient(135deg, #a81428, #CF1B34); border-radius: 50px; font-weight: 600; font-size: 14px; letter-spacing: 0.5px; box-shadow: 0 4px 20px rgba(207, 27, 52, 0.3); font-family: 'Raleway', 'Inter', sans-serif;">
//                 Go to Your Dashboard â†’
//               </a>
//             </div>
            
//             <div class="divider"></div>
            
//             <div class="support-box">
//               <p><strong>Need Help?</strong></p>
//               <p>Our team is here for you.</p>
//               <p style="margin: 10px 0 0 0;">
//                 <a href="mailto:${from.email}">${from.email}</a><br>
//                 +880 1234 567890
//               </p>
//             </div>
//           </div>
          
//           <div class="footer">
//             <div class="social-links">
//               <a href="#">Facebook</a> | 
//               <a href="#">Instagram</a> | 
//               <a href="#">YouTube</a>
//             </div>
//             <p style="margin: 5px 0;">&copy; ${currentYear} Nishita's Creation. All rights reserved.</p>
//             <p style="margin: 5px 0; color: ${NISHITAS_COLORS.primary};">
//               Crafted with care for those who value quality.
//             </p>
//             <div class="footer-links">
//               <a href="${frontendUrl}/privacy">Privacy Policy</a> | 
//               <a href="${frontendUrl}/terms">Terms of Service</a>
//             </div>
//           </div>
//         </div>
//       </body>
//       </html>
//     `;

//     // Send email using system configuration
//     const result = await sendEmail(
//       email,
//       `Welcome to Nishita's Creation, ${name}!`,
//       htmlContent,
//       null,
//       'system'
//     );

//     if (result.success) {
//       console.log('âœ… Google welcome email sent to:', email, 'Message ID:', result.messageId);
//       return { success: true, messageId: result.messageId };
//     } else {
//       throw new Error(result.error);
//     }
//   } catch (error) {
//     console.error('âŒ Google welcome email error:', error.message);
//     return { success: false, error: error.message };
//   }
// };

// module.exports = {
//   sendWelcomeEmail,
//   sendGoogleWelcomeEmail
// };


// utils/welcomeEmailService.js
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

/**
 * Send welcome email to newly registered customer (Regular Signup)
 * @param {string} email - Customer email
 * @param {string} name - Customer name (contactPerson)
 */
const sendWelcomeEmail = async (email, name) => {
  console.log('📧 Sending welcome email to:', email);

  try {
    // Get from address from database settings (system type)
    const from = await getFromAddress('system');
    const footerContact = await getFooterContact();

    if (!from.email) {
      throw new Error('System email not configured. Please set up email settings in admin panel.');
    }

    const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';
    const currentYear = new Date().getFullYear();

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Anime Kido, ${name}!</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
          body {
            font-family: ${FONT_BODY};
            line-height: 1.6;
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            padding: 0;
            background-color: ${TOYMART_COLORS.blueLight};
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
            background: linear-gradient(135deg, ${TOYMART_COLORS.blueLight} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%);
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
          .lead .highlight {
            color: ${TOYMART_COLORS.brand};
            font-weight: 700;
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
          .benefits-box {
            background: ${TOYMART_COLORS.skyForm};
            padding: 20px 22px;
            border-radius: 14px;
            margin: 18px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
          }
          .benefits-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .benefits-list li {
            padding: 10px 0;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            border-bottom: 1px dashed ${TOYMART_COLORS.border};
            color: ${TOYMART_COLORS.textMuted};
            font-size: 14px;
            font-family: ${FONT_BODY};
          }
          .benefits-list li:last-child { border-bottom: none; padding-bottom: 0; }
          .benefits-list li:first-child { padding-top: 0; }
          .benefits-list li .icon {
            color: ${TOYMART_COLORS.brand};
            font-size: 15px;
            flex-shrink: 0;
            line-height: 1.4;
          }
          .benefits-list li strong { color: ${TOYMART_COLORS.textPrimary}; }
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
          .support-box {
            background: ${TOYMART_COLORS.mintGlow};
            padding: 18px 20px;
            border-radius: 14px;
            border: 1px solid ${TOYMART_COLORS.success}33;
          }
          .support-box p {
            color: ${TOYMART_COLORS.textMuted};
            margin: 0 0 8px 0;
            font-size: 13px;
            font-family: ${FONT_BODY};
          }
          .support-box strong { color: ${TOYMART_COLORS.textPrimary}; }
          .support-box a {
            color: ${TOYMART_COLORS.brand};
            text-decoration: none;
            font-weight: 700;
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
          .footer-links {
            margin-top: 14px;
            font-size: 12px;
            color: ${TOYMART_COLORS.textSoft};
          }
          .footer-links a {
            color: ${TOYMART_COLORS.textMuted};
            text-decoration: none;
            margin: 0 8px;
            font-family: ${FONT_BODY};
          }
        </style>
      </head>
      <body>
        <div class="container">

          <!-- HEADER -->
          <div class="header">
            <div class="badge">
              <span>★</span>
              <span>Welcome to the family!</span>
            </div>
            <h1>Welcome to <span class="hl">Anime Kido</span>,<br>${name.split(' ')[0] || name} 🧸</h1>
            <p>Where playtime meets imagination</p>
          </div>

          <!-- CONTENT -->
          <div class="content">
            <p class="greeting">Dear <strong>${name}</strong>,</p>
            <p class="lead">
              <span class="highlight">Welcome to the Anime Kido family!</span> We're delighted to have you with us.
              Your account has been successfully created and verified. Get ready to explore our curated
              collection of toys, games, and playful essentials for your little ones.
            </p>

            <!-- BENEFITS -->
            <div class="section-title">
              <span class="dot"></span>
              <span>What Awaits You at Anime Kido</span>
            </div>

            <div class="benefits-box">
              <ul class="benefits-list">
                <li><span class="icon">✦</span> <span><strong>Curated Toys</strong> — Safe, fun, and age-appropriate picks for every child</span></li>
                <li><span class="icon">✦</span> <span><strong>Genuine Quality</strong> — 100% authentic products, sourced with care</span></li>
                <li><span class="icon">✦</span> <span><strong>Fast Delivery</strong> — Quick, reliable shipping across Bangladesh</span></li>
                <li><span class="icon">✦</span> <span><strong>Personal Support</strong> — Our team is here to help you</span></li>
                <li><span class="icon">✦</span> <span><strong>Member Offers</strong> — Exclusive deals and reward points for our community</span></li>
              </ul>
            </div>

            <!-- CTA -->
            <div class="cta-wrap">
              <a href="${frontendUrl}/customer/dashboard" class="cta" style="color:#FFFFFF !important; text-decoration:none;">Go to Your Dashboard →</a>
            </div>

            <div class="divider"></div>

            <!-- SUPPORT -->
            <div class="support-box">
              <p><strong>Need Help?</strong></p>
              <p>Our friendly team is here for you.</p>
              <p style="margin: 10px 0 0 0;">
                <a href="mailto:${from.email}">${from.email}</a><br>
                ${footerContact.phone}
              </p>
            </div>
          </div>

          <!-- FOOTER -->
          <div class="footer">
            <p>Warm regards,</p>
            <p class="sign-name">The Anime Kido Team</p>
            <p class="footer-small">
              📍 ${footerContact.address}<br>
              📞 ${footerContact.phone} &nbsp;•&nbsp; ✉️ ${from.email}<br>
              <a href="${frontendUrl}">${frontendUrl}</a>
            </p>
            <p class="footer-small" style="margin-top: 16px;">
              &copy; ${currentYear} Anime Kido. All rights reserved.
            </p>
            <div class="footer-links">
              <a href="${frontendUrl}/privacy">Privacy Policy</a> |
              <a href="${frontendUrl}/terms">Terms of Service</a>
            </div>
          </div>

        </div>
      </body>
      </html>
    `;

    // Send email using system configuration
    const result = await sendEmail(
      email,
      `🧸 Welcome to Anime Kido, ${name}!`,
      htmlContent,
      null,
      'system'
    );

    if (result.success) {
      console.log('✅ Welcome email sent to:', email, 'Message ID:', result.messageId);
      return { success: true, messageId: result.messageId };
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('❌ Welcome email error:', error.message);
    return { success: false, error: error.message };
  }
};

/**
 * Send welcome email for Google signup users
 * @param {string} email - Customer email
 * @param {string} name - Customer name
 * @param {boolean} requiresProfileCompletion - Whether profile needs completion
 */
const sendGoogleWelcomeEmail = async (email, name, requiresProfileCompletion = true) => {
  console.log('📧 Sending Google welcome email to:', email);

  try {
    // Get from address from database settings (system type)
    const from = await getFromAddress('system');
    const footerContact = await getFooterContact();

    if (!from.email) {
      throw new Error('System email not configured. Please set up email settings in admin panel.');
    }

    const frontendUrl = process.env.FRONTEND_URL || 'https://dashing-melba-2bf5aa.netlify.app';
    const currentYear = new Date().getFullYear();

    const profileNote = requiresProfileCompletion ? `
      <div class="section-title" style="margin-top: 26px;">
        <span class="dot"></span>
        <span>Complete Your Profile</span>
      </div>
      <div class="benefits-box" style="background: ${TOYMART_COLORS.peachGlow}; border-color: ${TOYMART_COLORS.brand}1A;">
        <p style="margin: 0; font-size: 14px; color: ${TOYMART_COLORS.textMuted}; font-family: ${FONT_BODY};">
          Please visit your dashboard to complete your profile information so we can personalize your experience and serve you better.
        </p>
      </div>
    ` : '';

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to Anime Kido, ${name}!</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
          body {
            font-family: ${FONT_BODY};
            line-height: 1.6;
            color: ${TOYMART_COLORS.textPrimary};
            margin: 0;
            padding: 0;
            background-color: ${TOYMART_COLORS.blueLight};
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
            background: linear-gradient(135deg, ${TOYMART_COLORS.blueLight} 0%, ${TOYMART_COLORS.skyDeep} 55%, #C9E9F4 100%);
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
          .lead .highlight {
            color: ${TOYMART_COLORS.brand};
            font-weight: 700;
          }
          .google-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: ${TOYMART_COLORS.blueLight};
            padding: 8px 16px;
            border-radius: 999px;
            font-size: 12px;
            margin: 10px 0 15px;
            border: 1px solid ${TOYMART_COLORS.blue}33;
            color: ${TOYMART_COLORS.textMuted};
            font-family: ${FONT_BODY};
          }
          .google-badge .icon {
            color: ${TOYMART_COLORS.blue};
          }
          .google-badge strong {
            color: ${TOYMART_COLORS.blue};
            font-weight: 700;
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
          .benefits-box {
            background: ${TOYMART_COLORS.skyForm};
            padding: 20px 22px;
            border-radius: 14px;
            margin: 18px 0;
            border: 1px solid ${TOYMART_COLORS.brand}1A;
          }
          .benefits-list {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .benefits-list li {
            padding: 10px 0;
            display: flex;
            align-items: flex-start;
            gap: 12px;
            border-bottom: 1px dashed ${TOYMART_COLORS.border};
            color: ${TOYMART_COLORS.textMuted};
            font-size: 14px;
            font-family: ${FONT_BODY};
          }
          .benefits-list li:last-child { border-bottom: none; padding-bottom: 0; }
          .benefits-list li:first-child { padding-top: 0; }
          .benefits-list li .icon {
            color: ${TOYMART_COLORS.brand};
            font-size: 15px;
            flex-shrink: 0;
            line-height: 1.4;
          }
          .benefits-list li strong { color: ${TOYMART_COLORS.textPrimary}; }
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
          .support-box {
            background: ${TOYMART_COLORS.mintGlow};
            padding: 18px 20px;
            border-radius: 14px;
            border: 1px solid ${TOYMART_COLORS.success}33;
          }
          .support-box p {
            color: ${TOYMART_COLORS.textMuted};
            margin: 0 0 8px 0;
            font-size: 13px;
            font-family: ${FONT_BODY};
          }
          .support-box strong { color: ${TOYMART_COLORS.textPrimary}; }
          .support-box a {
            color: ${TOYMART_COLORS.brand};
            text-decoration: none;
            font-weight: 700;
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
          .footer-links {
            margin-top: 14px;
            font-size: 12px;
            color: ${TOYMART_COLORS.textSoft};
          }
          .footer-links a {
            color: ${TOYMART_COLORS.textMuted};
            text-decoration: none;
            margin: 0 8px;
            font-family: ${FONT_BODY};
          }
        </style>
      </head>
      <body>
        <div class="container">

          <!-- HEADER -->
          <div class="header">
            <div class="badge">
              <span>★</span>
              <span>Welcome to the family!</span>
            </div>
            <h1>Welcome to <span class="hl">Anime Kido</span>,<br>${name.split(' ')[0] || name} 🧸</h1>
            <p>Where playtime meets imagination</p>
          </div>

          <!-- CONTENT -->
          <div class="content">
            <p class="greeting">Dear <strong>${name}</strong>,</p>
            <div class="google-badge">
              <span class="icon">✦</span>
              <span>You've signed up with <strong>Google</strong></span>
            </div>
            <p class="lead">
              <span class="highlight">Welcome to the Anime Kido family!</span> We're so glad you've joined us.
              Your account has been successfully created with Google Sign-In. Get ready to explore our curated
              collection of toys, games, and playful essentials.
            </p>

            ${profileNote}

            <!-- BENEFITS -->
            <div class="section-title">
              <span class="dot"></span>
              <span>Your Anime Kido Benefits</span>
            </div>

            <div class="benefits-box">
              <ul class="benefits-list">
                <li><span class="icon">✦</span> <span><strong>Curated Toys</strong> — Safe, fun, and age-appropriate picks for every child</span></li>
                <li><span class="icon">✦</span> <span><strong>Genuine Quality</strong> — 100% authentic products, sourced with care</span></li>
                <li><span class="icon">✦</span> <span><strong>Fast Delivery</strong> — Quick, reliable shipping across Bangladesh</span></li>
                <li><span class="icon">✦</span> <span><strong>Personal Support</strong> — Our team is here to help you</span></li>
                <li><span class="icon">✦</span> <span><strong>Member Offers</strong> — Exclusive deals and reward points for our community</span></li>
              </ul>
            </div>

            <!-- CTA -->
            <div class="cta-wrap">
              <a href="${frontendUrl}/customer/dashboard" class="cta" style="color:#FFFFFF !important; text-decoration:none;">Go to Your Dashboard →</a>
            </div>

            <div class="divider"></div>

            <!-- SUPPORT -->
            <div class="support-box">
              <p><strong>Need Help?</strong></p>
              <p>Our friendly team is here for you.</p>
              <p style="margin: 10px 0 0 0;">
                <a href="mailto:${from.email}">${from.email}</a><br>
                ${footerContact.phone}
              </p>
            </div>
          </div>

          <!-- FOOTER -->
          <div class="footer">
            <p>Warm regards,</p>
            <p class="sign-name">The Anime Kido Team</p>
            <p class="footer-small">
              📍 ${footerContact.address}<br>
              📞 ${footerContact.phone} &nbsp;•&nbsp; ✉️ ${from.email}<br>
              <a href="${frontendUrl}">${frontendUrl}</a>
            </p>
            <p class="footer-small" style="margin-top: 16px;">
              &copy; ${currentYear} Anime Kido. All rights reserved.
            </p>
            <div class="footer-links">
              <a href="${frontendUrl}/privacy">Privacy Policy</a> |
              <a href="${frontendUrl}/terms">Terms of Service</a>
            </div>
          </div>

        </div>
      </body>
      </html>
    `;

    // Send email using system configuration
    const result = await sendEmail(
      email,
      `🧸 Welcome to Anime Kido, ${name}!`,
      htmlContent,
      null,
      'system'
    );

    if (result.success) {
      console.log('✅ Google welcome email sent to:', email, 'Message ID:', result.messageId);
      return { success: true, messageId: result.messageId };
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    console.error('❌ Google welcome email error:', error.message);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendWelcomeEmail,
  sendGoogleWelcomeEmail
};
