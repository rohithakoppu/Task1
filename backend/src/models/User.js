const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '' },
  location: { type: String, default: 'Nandigama, Andhra Pradesh, India' },
  title: { type: String, default: 'CSE Student | AI Enthusiast | Full Stack Developer' },
  resumeUrl: { type: String, default: '' },
  cgpa: { type: String, default: '9.2' },
  college: { type: String, default: 'B.Tech Computer Science Engineering' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
