const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const crypto = require('crypto');

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      xp: user.xp,
      level: user.level,
      intent: user.intent
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const referralCode = name.substring(0, 3).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();

    const user = await User.create({
      name,
      email,
      password,
      referralCode
    });

    if (user) {
      generateToken(res, user._id);
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        referralCode: user.referralCode
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Google auth
// @route   POST /api/auth/google
// @access  Public
const googleAuth = async (req, res) => {
  const { name, email, googleId } = req.body;
  
  try {
    let user = await User.findOne({ email });
    if (!user) {
      const referralCode = name.substring(0, 3).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
      user = await User.create({
        name,
        email,
        googleId,
        referralCode
      });
    }
    
    generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      xp: user.xp,
      level: user.level,
      intent: user.intent
    });
  } catch (error) {
    res.status(400).json({ message: 'Google auth failed' });
  }
};

// @desc    Firebase Google auth
// @route   POST /api/auth/firebase-login
// @access  Public (Verified via middleware)
const firebaseLogin = async (req, res) => {
  const { name, email, uid } = req.user;
  
  try {
    let user = await User.findOne({ email });
    if (!user) {
      // Create a unique referral code if it's a new user
      const referralCode = name.split(' ')[0].toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
      user = await User.create({
        name,
        email,
        googleId: uid,
        referralCode
      });
    } else if (!user.googleId) {
      // Link Google ID if user existed with password but now logs in via Google
      user.googleId = uid;
      await user.save();
    }
    
    generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      xp: user.xp,
      level: user.level,
      intent: user.intent
    });
  } catch (error) {
    console.error('Firebase Login Error:', error);
    res.status(500).json({ message: 'Internal server error during Firebase login' });
  }
};

// @desc    Forgot Password (mock email send)
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const resetToken = crypto.randomBytes(20).toString('hex');
  console.log(`Sending Mock verification email to ${email} with token ${resetToken}`);

  res.json({ message: 'Password reset email sent' });
};

module.exports = {
  loginUser,
  registerUser,
  logoutUser,
  googleAuth,
  firebaseLogin,
  forgotPassword
};
