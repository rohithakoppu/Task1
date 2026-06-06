const Certification = require('../models/Certification');

exports.getCertifications = async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const certifications = await Certification.find(query).sort({ featured: -1, issueDate: -1 });
    res.json({ success: true, data: certifications });
  } catch (error) { next(error); }
};

exports.createCertification = async (req, res, next) => {
  try {
    const cert = await Certification.create(req.body);
    res.status(201).json({ success: true, data: cert, message: 'Certification added successfully' });
  } catch (error) { next(error); }
};

exports.updateCertification = async (req, res, next) => {
  try {
    const cert = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!cert) return res.status(404).json({ success: false, message: 'Certification not found' });
    res.json({ success: true, data: cert, message: 'Certification updated successfully' });
  } catch (error) { next(error); }
};

exports.deleteCertification = async (req, res, next) => {
  try {
    const cert = await Certification.findByIdAndDelete(req.params.id);
    if (!cert) return res.status(404).json({ success: false, message: 'Certification not found' });
    res.json({ success: true, message: 'Certification deleted successfully' });
  } catch (error) { next(error); }
};
