const express = require('express');
const router = express.Router();
const { trackEvent } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');

router.post('/track', protect, trackEvent);

module.exports = router;
