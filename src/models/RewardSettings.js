const mongoose = require('mongoose');

const rewardSettingsSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    registrationPointsEnabled: { type: Boolean, default: true },
    registrationPoints: { type: Number, default: 50 },
    purchaseRewardPercentage: { type: Number, default: 2 },
    minPointsForRedemption: { type: Number, default: 100 },
    pointsPerTk: { type: Number, default: 100 },
    maxDiscountPerOrder: { type: Number, default: 200 },
    expiryEnabled: { type: Boolean, default: true },
    validityDays: { type: Number, default: 180 },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.RewardSettings ||
  mongoose.model('RewardSettings', rewardSettingsSchema);