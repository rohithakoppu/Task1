const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  longDescription: { type: String, default: '' },
  technologies: [{ type: String, trim: true }],
  category: {
    type: String,
    enum: ['Web Development', 'UI Design', 'Full Stack', 'Frontend', 'Backend', 'AI/ML', 'Mobile', 'Other'],
    default: 'Web Development',
  },
  githubLink: { type: String, default: '' },
  liveLink: { type: String, default: '' },
  images: [{ type: String }],
  thumbnail: { type: String, default: '' },
  tags: [{ type: String, trim: true }],
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['completed', 'in-progress', 'planned'], default: 'completed' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.index({ title: 'text', description: 'text', technologies: 'text', tags: 'text' });

module.exports = mongoose.model('Project', projectSchema);
