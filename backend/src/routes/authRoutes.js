const express = require('express');
const router = express.Router();
const { login, getMe, logout, setupAdmin } = require('../controllers/authController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.post('/setup', setupAdmin);

module.exports = router;
