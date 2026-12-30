// utils/contactEmailService.js
const { sendEmail, getFromAddress, getOwnerEmail } = require('./emailService');
const { getFooterContact } = require('./footerContact');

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
    const footerContact = await getFooterContact();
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
    const customerSubject = `🧸 Anime Kido — We got your message (${productInterest})`;

    const customerHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Anime Kido — We got your message</title>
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
            <p>Thank you for reaching out to Anime Kido</p>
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
            <p class="sign-name">The Anime Kido Team</p>
            <p class="footer-small">
              📍 ${footerContact.address}<br>
              📞 ${footerContact.phone} &nbsp;•&nbsp; ✉️ ${from.email}<br>
              <a href="${frontendUrl}">${frontendUrl}</a>
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    const customerText = `
Dear ${name},

Thank you for reaching out to Anime Kido! We've received your inquiry and our team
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
The Anime Kido Team

${footerContact.address}
Phone: ${footerContact.phone}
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
        <title>New Contact Form Submission — Anime Kido</title>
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
              A new inquiry has been submitted on the <strong>Anime Kido</strong> website.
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
              This is an automated notification from the Anime Kido contact form.
              <span class="urgent">Please respond within 24 hours.</span>
            </p>
            <p class="footer-small">
              📍 ${footerContact.address}<br>
              📞 ${footerContact.phone} &nbsp;•&nbsp; ✉️ ${from.email}
            </p>
            <p class="footer-small">
              Thank you for being part of the Anime Kido family. 🧸
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    const adminText = `
New Contact Form Submission — Anime Kido

A new inquiry has been submitted on the Anime Kido website.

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

This is an automated notification from the Anime Kido contact form.
Please respond within 24 hours.

${footerContact.address}
Phone: ${footerContact.phone}
Email: ${from.email}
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
