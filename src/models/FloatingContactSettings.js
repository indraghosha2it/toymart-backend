const mongoose = require('mongoose');

const floatingContactSettingsSchema = new mongoose.Schema({
  // Which button is enabled: 'whatsapp' | 'messenger' | 'none'
  activeButton: {
    type: String,
    enum: ['whatsapp', 'messenger', 'none'],
    default: 'none'
  },

  // WhatsApp config
  whatsappNumber: {
    type: String,
    trim: true,
    default: ''
  },
  whatsappMessage: {
    type: String,
    trim: true,
    default: "Hello! I'm interested in your products."
  },

  // Messenger config
  messengerPageUsername: {
    type: String,
    trim: true,
    default: ''
  },
  messengerMessage: {
    type: String,
    trim: true,
    default: "Hello! I'm interested in your products."
  },

  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Ensure only one document exists
floatingContactSettingsSchema.statics.getSettings = async function () {
  let settings = await this.findOne();
  if (!settings) {
    settings = await this.create({});
  }
  return settings;
};

module.exports =
  mongoose.models.FloatingContactSettings ||
  mongoose.model('FloatingContactSettings', floatingContactSettingsSchema);