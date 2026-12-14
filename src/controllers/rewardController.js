const RewardSettings = require('../models/RewardSettings');
const User = require('../models/User');
const Order = require('../models/Order');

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

// Get-or-create the single settings doc
async function getSettings() {
  let settings = await RewardSettings.findOne();
  if (!settings) settings = await RewardSettings.create(DEFAULTS);
  return settings;
}

// ------------------------------------------------------------
// @desc    Admin dashboard data (stats, users, orders)
// @route   GET /api/admin/rewards
// @access  Private (Admin/Mod/SuperAdmin)
// ------------------------------------------------------------
exports.getRewardsOverview = async (req, res) => {
  try {
    const settings = await getSettings();

    // ---- Stats ----
    const users = await User.find({
      rewardPointsBalance: { $gt: 0 },
    })
      .select('contactPerson companyName email rewardPointsBalance')
      .sort({ rewardPointsBalance: -1 })
      .lean();

    const totalBalance = users.reduce(
      (sum, u) => sum + (u.rewardPointsBalance || 0),
      0
    );

    const orders = await Order.find({
      $or: [
        { rewardPointsEarned: { $gt: 0 } },
        { rewardPointsRedeemed: { $gt: 0 } },
      ],
    })
            .select(
        'orderNumber customerName userId rewardPointsEarned rewardPointsRedeemed rewardPointsDiscount status createdAt'
      )
      .populate('userId', 'contactPerson email')
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const totalEarned = orders.reduce(
      (sum, o) => sum + (o.rewardPointsEarned || 0),
      0
    );
    const totalRedeemed = orders.reduce(
      (sum, o) => sum + (o.rewardPointsRedeemed || 0),
      0
    );

    // ---- Normalize users ----
    const usersNormalized = users.map((u) => ({
      _id: u._id,
      name: u.contactPerson || u.companyName || u.email || 'User',
      email: u.email || '',
      rewardPointsBalance: u.rewardPointsBalance || 0,
    }));

    // ---- Normalize orders ----
      // ---- Normalize orders ----
    const ordersNormalized = orders.map((o) => ({
      _id: o._id,
      orderNumber: o.orderNumber,
      customerName:
        o.customerName ||
        o.userId?.contactPerson ||
        o.userId?.email ||
        '—',
      customerEmail: o.userId?.email || '—',
      rewardPointsEarned: o.rewardPointsEarned || 0,
      rewardPointsRedeemed: o.rewardPointsRedeemed || 0,
      rewardPointsDiscount: o.rewardPointsDiscount || 0,
      status: o.status || '—',
      createdAt: o.createdAt,
    }));

    res.json({
      success: true,
      settings,
      pointsPerTk: settings.pointsPerTk,
      stats: {
        totalBalance,
        totalBalanceTk: Math.floor(totalBalance / settings.pointsPerTk),
        usersWithBalance: usersNormalized.length,
        totalEarned,
        totalRedeemed,
      },
      users: usersNormalized,
      orders: ordersNormalized,
    });
  } catch (error) {
    console.error('getRewardsOverview error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to load rewards',
    });
  }
};

// ------------------------------------------------------------
// @desc    Update reward settings
// @route   PUT /api/admin/rewards/settings
// @access  Private (Admin/Mod/SuperAdmin)
// ------------------------------------------------------------
exports.updateRewardSettings = async (req, res) => {
  try {
    const settings = await getSettings();

    const allowed = [
      'enabled',
      'registrationPointsEnabled',
      'registrationPoints',
      'purchaseRewardPercentage',
      'minPointsForRedemption',
      'pointsPerTk',
      'maxDiscountPerOrder',
      'expiryEnabled',
      'validityDays',
    ];

    allowed.forEach((key) => {
      if (req.body[key] !== undefined) {
        settings[key] =
          typeof settings[key] === 'boolean'
            ? !!req.body[key]
            : Number(req.body[key]);
      }
    });

    await settings.save();

    res.json({
      success: true,
      message: 'Reward settings updated',
      settings,
    });
  } catch (error) {
    console.error('updateRewardSettings error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update settings',
    });
  }
};