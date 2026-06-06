const User = require('../models/User');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findOne({ role: 'admin' }).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.json({ success: true, data: user });
  } catch (error) { next(error); }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['name', 'bio', 'location', 'title', 'avatar', 'resumeUrl', 'cgpa', 'college'];
    const updates = {};
    allowedFields.forEach(field => { if (req.body[field] !== undefined) updates[field] = req.body[field]; });
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json({ success: true, data: user, message: 'Profile updated successfully' });
  } catch (error) { next(error); }
};

exports.updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) { next(error); }
};
