const express = require('express');
const router = express.Router();
const { getGamificationStatus, completeTask } = require('../controllers/gamificationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/status', protect, getGamificationStatus);
router.post('/complete-task', protect, completeTask);

module.exports = router;
