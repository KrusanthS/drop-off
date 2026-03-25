const express = require('express');
const router = express.Router();
const { getReferrals } = require('../controllers/referralController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getReferrals);

module.exports = router;
