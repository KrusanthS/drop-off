const mongoose = require('mongoose');

const eventSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    actionType: { type: String, required: true }, // e.g. 'signup', 'onboarding_complete', 'view_dashboard'
    metadata: { type: mongoose.Schema.Types.Mixed }, // flexible format for additional data
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
