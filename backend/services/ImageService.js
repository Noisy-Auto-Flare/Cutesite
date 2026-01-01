const ImageModel = require('../models/ImageModel');

/**
 * Image Service - Business logic for image operations
 */
class ImageService {
  /**
   * Validate if a string is a valid image URL
   * @param {string} url - The URL to validate
   * @returns {boolean} - True if valid, false otherwise
   */
  static validateImageUrl(url) {
    if (!url || typeof url !== 'string') {
      return false;
    }

    try {
      const urlObj = new URL(url);
      // Check if protocol is http or https
      if (!['http:', 'https:'].includes(urlObj.protocol)) {
        return false;
      }

      // Basic check for common image extensions (optional, as some URLs don't have extensions)
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'];
      const hasImageExtension = imageExtensions.some(ext => 
        urlObj.pathname.toLowerCase().endsWith(ext)
      );

      // Allow URLs with or without image extensions (some image hosting services don't use extensions)
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Save an image URL to the database
   * @param {string} url - The image URL to save
   * @returns {Promise<Object>} - The saved image object
   * @throws {Error} - If URL is invalid
   */
  static async saveImage(url) {
    if (!this.validateImageUrl(url)) {
      throw new Error('Invalid image URL. Please provide a valid HTTP/HTTPS URL.');
    }

    return await ImageModel.saveImage(url);
  }

  /**
   * Get the latest image URL from the database
   * @returns {Promise<Object|null>} - The latest image or null
   */
  static async getLatestImage() {
    return await ImageModel.getLatestImage();
  }
}

module.exports = ImageService;

