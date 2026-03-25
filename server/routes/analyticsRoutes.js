const express = require('express');
const router = express.Router();
const { getDropoffAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/dropoff', protect, getDropoffAnalytics);

module.exports = router;
