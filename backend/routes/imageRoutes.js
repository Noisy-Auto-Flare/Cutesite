const express = require('express');
const router = express.Router();
const ImageController = require('../controllers/ImageController');

/**
 * Image Routes
 */
router.post('/images', ImageController.saveImage);
router.get('/images/latest', ImageController.getLatestImage);

module.exports = router;

