const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    if (user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access only' });
    }
    const token = generateToken(user._id);
    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role, avatar: user.avatar },
    });
  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

exports.logout = (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
};

exports.setupAdmin = async (req, res, next) => {
  try {
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      return res.status(400).json({ success: false, message: 'Admin already exists' });
    }
    const admin = await User.create({
      name: 'Koppu Rohitha',
      email: process.env.ADMIN_EMAIL || 'rohithakoppu2007@gmail.com',
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      role: 'admin',
      location: 'Nandigama, Andhra Pradesh, India',
      title: 'CSE Student | AI Enthusiast | Full Stack Developer',
      cgpa: '9.2',
      college: 'B.Tech Computer Science Engineering',
    });
    const token = generateToken(admin._id);
    res.status(201).json({ success: true, token, message: 'Admin created successfully' });
  } catch (error) {
    next(error);
  }
};
