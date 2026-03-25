const Referral = require('../models/Referral');

const getReferrals = async (req, res) => {
  try {
    const referrals = await Referral.find({ referrer: req.user._id }).populate('referredUser', 'name email');
    res.json(referrals);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching referrals' });
  }
};

module.exports = { getReferrals };
