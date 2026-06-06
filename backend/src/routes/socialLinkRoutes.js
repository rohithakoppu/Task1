const express = require('express');
const router = express.Router();
const { getSocialLinks, createSocialLink, updateSocialLink, deleteSocialLink } = require('../controllers/socialLinkController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getSocialLinks);
router.post('/', protect, adminOnly, createSocialLink);
router.put('/:id', protect, adminOnly, updateSocialLink);
router.delete('/:id', protect, adminOnly, deleteSocialLink);

module.exports = router;
