const FloatingContactSettings = require('../models/FloatingContactSettings');

// @desc    Get floating contact settings
// @route   GET /api/floating-contact/settings
// @access  Public
const getFloatingContactSettings = async (req, res) => {
  try {
    const settings = await FloatingContactSettings.getSettings();
    res.json({
      success: true,
      data: {
        activeButton: settings.activeButton,
        whatsappNumber: settings.whatsappNumber,
        whatsappMessage: settings.whatsappMessage,
        messengerPageUsername: settings.messengerPageUsername,
        messengerMessage: settings.messengerMessage
      }
    });
  } catch (error) {
    console.error('Get floating contact settings error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Update floating contact settings
// @route   PUT /api/floating-contact/settings
// @access  Private (Admin/Moderator)
const updateFloatingContactSettings = async (req, res) => {
  try {
    const {
      activeButton,
      whatsappNumber,
      whatsappMessage,
      messengerPageUsername,
      messengerMessage
    } = req.body;

    // Validate activeButton
    const allowedButtons = ['whatsapp', 'messenger', 'none'];
    if (activeButton && !allowedButtons.includes(activeButton)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid activeButton value'
      });
    }

    // Validate required fields for the selected button
    if (activeButton === 'whatsapp' && !whatsappNumber) {
      return res.status(400).json({
        success: false,
        error: 'WhatsApp number is required when WhatsApp is enabled'
      });
    }
    if (activeButton === 'messenger' && !messengerPageUsername) {
      return res.status(400).json({
        success: false,
        error: 'Messenger page username is required when Messenger is enabled'
      });
    }

    // Sanitize WhatsApp number (digits only)
    const cleanWhatsapp = (whatsappNumber || '').replace(/[^0-9]/g, '');
    // Sanitize messenger username (strip leading @ or full URLs)
    const cleanMessenger = (messengerPageUsername || '')
      .replace(/^@/, '')
      .replace(/^https?:\/\/(www\.)?(m\.me|facebook\.com|messenger\.com)\//i, '')
      .replace(/\/$/, '')
      .trim();

    let settings = await FloatingContactSettings.findOne();
    if (!settings) settings = new FloatingContactSettings();

    if (activeButton !== undefined) settings.activeButton = activeButton;
    if (whatsappNumber !== undefined) settings.whatsappNumber = cleanWhatsapp;
    if (whatsappMessage !== undefined) settings.whatsappMessage = whatsappMessage;
    if (messengerPageUsername !== undefined)
      settings.messengerPageUsername = cleanMessenger;
    if (messengerMessage !== undefined)
      settings.messengerMessage = messengerMessage;

    settings.updatedBy = req.user._id;
    settings.lastUpdated = new Date();

    await settings.save();

    res.json({
      success: true,
      data: {
        activeButton: settings.activeButton,
        whatsappNumber: settings.whatsappNumber,
        whatsappMessage: settings.whatsappMessage,
        messengerPageUsername: settings.messengerPageUsername,
        messengerMessage: settings.messengerMessage
      },
      message: 'Floating contact settings updated successfully'
    });
  } catch (error) {
    console.error('Update floating contact settings error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getFloatingContactSettings,
  updateFloatingContactSettings
};