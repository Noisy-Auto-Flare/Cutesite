const ImageService = require('../services/ImageService');

/**
 * Image Controller - Handles HTTP requests and responses
 */
class ImageController {
  /**
   * POST /api/images - Save a new image URL
   */
  static async saveImage(req, res) {
    try {
      const { url } = req.body;

      if (!url) {
        return res.status(400).json({
          success: false,
          error: 'Image URL is required'
        });
      }

      const savedImage = await ImageService.saveImage(url);

      res.status(201).json({
        success: true,
        data: savedImage,
        message: 'Image URL saved successfully'
      });
    } catch (error) {
      console.error('Error saving image:', error);
      res.status(400).json({
        success: false,
        error: error.message || 'Failed to save image URL'
      });
    }
  }

  /**
   * GET /api/images/latest - Get the most recent image URL
   */
  static async getLatestImage(req, res) {
    try {
      const image = await ImageService.getLatestImage();

      if (!image) {
        return res.status(404).json({
          success: false,
          error: 'No images found'
        });
      }

      res.json({
        success: true,
        data: image
      });
    } catch (error) {
      console.error('Error fetching latest image:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch latest image'
      });
    }
  }
}

module.exports = ImageController;

