const express = require('express');
const router = express.Router();
const {
  loginUser,
  registerUser,
  logoutUser,
  googleAuth,
  firebaseLogin,
  forgotPassword
} = require('../controllers/authController');
const verifyToken = require('../middleware/firebaseAuth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post('/google', googleAuth);
router.post('/firebase-login', verifyToken, firebaseLogin);
router.post('/forgot-password', forgotPassword);

module.exports = router;
