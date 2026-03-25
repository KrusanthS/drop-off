const Event = require('../models/Event');

const trackEvent = async (req, res) => {
  const { actionType, metadata } = req.body;

  try {
    const event = await Event.create({
      user: req.user._id,
      actionType,
      metadata
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: 'Failed to track event' });
  }
};

module.exports = { trackEvent };
