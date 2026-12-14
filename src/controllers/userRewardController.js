const User = require('../models/User');
const Order = require('../models/Order');
const RewardSettings = require('../models/RewardSettings');

// ------------------------------------------------------------
// @desc    Get current customer's reward summary + per-order history
// @route   GET /api/user/rewards
// @access  Private (Customer only — but any logged-in user will see their own data)
// ------------------------------------------------------------
exports.getMyRewards = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).lean();
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Load settings (or defaults)
    let settings = await RewardSettings.findOne().lean();
    if (!settings) {
      settings = {
        enabled: true,
        pointsPerTk: 100,
      };
    }

    if (!settings.enabled) {
      return res.json({
        success: true,
        data: {
          enabled: false,
          balance: 0,
          balanceValueTk: 0,
          pointsPerTk: settings.pointsPerTk,
          totals: { earned: 0, pending: 0, redeemed: 0 },
          orders: [],
        },
      });
    }

    const pointsPerTk = settings.pointsPerTk || 100;
    const balance = user.rewardPointsBalance || 0;
    const balanceValueTk = Math.floor(balance / pointsPerTk);

    // Fetch orders where reward points were involved
    const orders = await Order.find({
      userId: user._id,
      $or: [
        { rewardPointsEarned: { $gt: 0 } },
        { rewardPointsRedeemed: { $gt: 0 } },
      ],
    })
      .select(
        'orderNumber items rewardPointsEarned rewardPointsRedeemed rewardPointsDiscount orderStatus createdAt'
      )
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    // Compute totals
    const totalEarned = orders.reduce(
      (sum, o) => sum + (o.rewardPointsEarned || 0),
      0
    );
    const totalRedeemed = orders.reduce(
      (sum, o) => sum + (o.rewardPointsRedeemed || 0),
      0
    );
    const totalPending = orders
      .filter((o) => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled')
      .reduce((sum, o) => sum + (o.rewardPointsEarned || 0), 0);

    // Normalize orders for the UI
    const normalizedOrders = orders.map((o) => ({
      _id: o._id,
      orderNumber: o.orderNumber,
      status: o.orderStatus || 'pending',
      createdAt: o.createdAt,
      orderPoints: o.rewardPointsEarned || 0,
      rewardPointsRedeemed: o.rewardPointsRedeemed || 0,
      rewardPointsDiscount: o.rewardPointsDiscount || 0,
      credited: o.orderStatus === 'delivered' && (o.rewardPointsEarned || 0) > 0,
      items: (o.items || []).map((it) => ({
        title: it.title || it.productName || it.name || 'Item',
        quantity: it.quantity || 1,
      })),
    }));

    res.json({
      success: true,
      data: {
        enabled: true,
        balance,
        balanceValueTk,
        pointsPerTk,
        totals: {
          earned: totalEarned,
          pending: totalPending,
          redeemed: totalRedeemed,
        },
        orders: normalizedOrders,
      },
    });
  } catch (error) {
    console.error('getMyRewards error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to load rewards',
    });
  }
};

// Public checkout configuration: the projected earning rate is visible to guests too.
exports.getRewardCheckoutSettings = async (_req, res) => {
  try {
    const settings = await RewardSettings.findOne().lean() || {
      enabled: true, purchaseRewardPercentage: 2, pointsPerTk: 100,
      minPointsForRedemption: 100, maxDiscountPerOrder: 200,
    };
    res.json({ success: true, data: {
      enabled: !!settings.enabled,
      purchaseRewardPercentage: Number(settings.purchaseRewardPercentage) || 0,
      pointsPerTk: Number(settings.pointsPerTk) || 100,
      minPointsForRedemption: Number(settings.minPointsForRedemption) || 0,
      maxDiscountPerOrder: Number(settings.maxDiscountPerOrder) || 0,
      registrationPointsEnabled: !!settings.registrationPointsEnabled,
      registrationPoints: settings.registrationPointsEnabled ? (Number(settings.registrationPoints) || 0) : 0,
    }});
  } catch (error) {
    console.error('getRewardCheckoutSettings error:', error);
    res.status(500).json({ success: false, error: 'Failed to load reward settings' });
  }
};
