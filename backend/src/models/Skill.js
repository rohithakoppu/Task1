const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    enum: ['Programming Languages', 'Web Development', 'Backend', 'Database', 'AI/ML', 'Tools', 'Core Subjects', 'Other'],
    required: true,
  },
  proficiency: { type: Number, min: 0, max: 100, required: true },
  icon: { type: String, default: '' },
  color: { type: String, default: '#8B5CF6' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Skill', skillSchema);
