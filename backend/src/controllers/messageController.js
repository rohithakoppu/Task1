const Message = require('../models/Message');

exports.createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    const newMessage = await Message.create({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip,
    });
    res.status(201).json({ success: true, data: newMessage, message: 'Message sent successfully! I\'ll get back to you soon.' });
  } catch (error) { next(error); }
};

exports.getMessages = async (req, res, next) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query;
    const query = isRead !== undefined ? { isRead: isRead === 'true' } : {};
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [messages, total, unreadCount] = await Promise.all([
      Message.find(query).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Message.countDocuments(query),
      Message.countDocuments({ isRead: false }),
    ]);
    res.json({
      success: true,
      data: messages,
      unreadCount,
      pagination: { total, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (error) { next(error); }
};

exports.markAsRead = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    if (!message) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, data: message, message: 'Message marked as read' });
  } catch (error) { next(error); }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ success: false, message: 'Message not found' });
    res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) { next(error); }
};
