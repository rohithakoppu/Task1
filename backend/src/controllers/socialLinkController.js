const SocialLink = require('../models/SocialLink');

exports.getSocialLinks = async (req, res, next) => {
  try {
    const links = await SocialLink.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, data: links });
  } catch (error) { next(error); }
};

exports.createSocialLink = async (req, res, next) => {
  try {
    const link = await SocialLink.create(req.body);
    res.status(201).json({ success: true, data: link });
  } catch (error) { next(error); }
};

exports.updateSocialLink = async (req, res, next) => {
  try {
    const link = await SocialLink.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!link) return res.status(404).json({ success: false, message: 'Social link not found' });
    res.json({ success: true, data: link });
  } catch (error) { next(error); }
};

exports.deleteSocialLink = async (req, res, next) => {
  try {
    await SocialLink.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Social link deleted' });
  } catch (error) { next(error); }
};
