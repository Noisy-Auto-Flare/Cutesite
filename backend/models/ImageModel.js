const db = require('../config/database');

/**
 * Image Model - Handles all database operations for images
 */
class ImageModel {
  /**
   * Save a new image URL to the database
   * @param {string} url - The image URL to save
   * @returns {Promise<Object>} - The saved image object
   */
  static saveImage(url) {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO images (url) VALUES (?)',
        [url],
        function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({
              id: this.lastID,
              url: url,
              created_at: new Date().toISOString()
            });
          }
        }
      );
    });
  }

  /**
   * Get the most recent image URL from the database
   * @returns {Promise<Object|null>} - The most recent image or null
   */
  static getLatestImage() {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM images ORDER BY created_at DESC LIMIT 1',
        [],
        (err, row) => {
          if (err) {
            reject(err);
          } else {
            resolve(row || null);
          }
        }
      );
    });
  }
}

module.exports = ImageModel;

