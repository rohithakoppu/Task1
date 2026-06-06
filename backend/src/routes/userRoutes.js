const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, updatePassword } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/profile', getProfile);
router.put('/profile', protect, adminOnly, updateProfile);
router.put('/password', protect, adminOnly, updatePassword);

module.exports = router;
