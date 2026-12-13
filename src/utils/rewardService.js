const RewardSettings = require('../models/RewardSettings');

const DEFAULTS = {
  enabled: true,
  registrationPointsEnabled: true,
  registrationPoints: 50,
  purchaseRewardPercentage: 2,
  minPointsForRedemption: 100,
  pointsPerTk: 100,
  maxDiscountPerOrder: 200,
  expiryEnabled: true,
  validityDays: 180,
};

/**
 * Get (or lazily create) the single reward settings document.
 */
async function getRewardSettings() {
  let settings = await RewardSettings.findOne();
  if (!settings) {
    settings = await RewardSettings.create(DEFAULTS);
  }
  return settings;
}

/**
 * Award registration points to a user — safe to call multiple times.
 * Skips if:
 *   - rewards are disabled
 *   - registration points are disabled
 *   - points <= 0
 *   - user already received registration points
 *
 * Returns { awarded: boolean, points: number }
 */
async function awardRegistrationPoints(user) {
  try {
    if (!user || user.role !== 'customer') {
      return { awarded: false, points: 0 };
    }
    const settings = await getRewardSettings();

    if (!settings.enabled || !settings.registrationPointsEnabled) {
      return { awarded: false, points: 0 };
    }

    const points = Number(settings.registrationPoints) || 0;
    if (points <= 0) {
      return { awarded: false, points: 0 };
    }

    // Idempotency: check whether user already got registration points
    const alreadyAwarded = (user.rewardPointsHistory || []).some(
      (h) => h.type === 'registration'
    );
    if (alreadyAwarded) {
      return { awarded: false, points: 0 };
    }

    // Compute expiry (if enabled)
    let expiresAt = null;
    if (settings.expiryEnabled && settings.validityDays > 0) {
      expiresAt = new Date(
        Date.now() + settings.validityDays * 24 * 60 * 60 * 1000
      );
    }

    user.rewardPointsBalance = (user.rewardPointsBalance || 0) + points;
    user.rewardPointsHistory.push({
      type: 'registration',
      points,
      note: 'Welcome bonus — new account registration',
      expiresAt,
    });

    await user.save();

    return { awarded: true, points };
  } catch (error) {
    console.error('awardRegistrationPoints error:', error);
    return { awarded: false, points: 0 };
  }
}

module.exports = {
  getRewardSettings,
  awardRegistrationPoints,
};