const express = require('express');
const router = express.Router();
const { getCertifications, createCertification, updateCertification, deleteCertification } = require('../controllers/certificationController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', getCertifications);
router.post('/', protect, adminOnly, createCertification);
router.put('/:id', protect, adminOnly, updateCertification);
router.delete('/:id', protect, adminOnly, deleteCertification);

module.exports = router;
