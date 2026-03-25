const mongoose = require('mongoose');

const referralSchema = mongoose.Schema(
  {
    referrer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    referredUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    rewardAmount: { type: Number, default: 50 }, // XP points given for referral
  },
  { timestamps: true }
);

const Referral = mongoose.model('Referral', referralSchema);
module.exports = Referral;
