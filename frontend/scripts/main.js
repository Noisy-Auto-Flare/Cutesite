/**
 * Main Frontend JavaScript
 * Handles image URL submission and display
 */

// API Configuration
const API_BASE_URL = window.location.origin + '/api';

// DOM Elements
const imageForm = document.getElementById('imageForm');
const imageUrlInput = document.getElementById('imageUrl');
const imageContainer = document.getElementById('imageContainer');
const imagePlaceholder = document.getElementById('imagePlaceholder');
const displayImage = document.getElementById('displayImage');
const imageLoading = document.getElementById('imageLoading');
const messageDiv = document.getElementById('message');
const submitButton = document.getElementById('submitButton');

/**
 * Display a message to the user
 * @param {string} text - Message text
 * @param {string} type - Message type: 'success' or 'error'
 */
function showMessage(text, type = 'success') {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  messageDiv.style.display = 'block';
  
  // Auto-hide after 5 seconds
  setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 5000);
}

/**
 * Hide all message displays
 */
function hideMessage() {
  messageDiv.style.display = 'none';
}

/**
 * Show loading state
 */
function showLoading() {
  imageLoading.style.display = 'block';
  imagePlaceholder.style.display = 'none';
  displayImage.style.display = 'none';
}

/**
 * Hide loading state
 */
function hideLoading() {
  imageLoading.style.display = 'none';
}

/**
 * Display an image in the container
 * @param {string} imageUrl - The URL of the image to display
 */
function displayImageUrl(imageUrl) {
  // Show loading state
  showLoading();
  
  // Create a new image to test if it loads
  const img = new Image();
  
  img.onload = () => {
    // Image loaded successfully
    displayImage.src = imageUrl;
    displayImage.style.display = 'block';
    imagePlaceholder.style.display = 'none';
    hideLoading();
    
    // Add fade-in animation by triggering a reflow
    displayImage.style.animation = 'none';
    setTimeout(() => {
      displayImage.style.animation = 'imageFadeIn 0.8s ease-out, imageScale 0.8s ease-out';
    }, 10);
  };
  
  img.onerror = () => {
    // Image failed to load
    hideLoading();
    imagePlaceholder.style.display = 'flex';
    displayImage.style.display = 'none';
    showMessage('Sorry, we couldn\'t load that image. Please check the URL and try again. 💕', 'error');
  };
  
  // Start loading the image
  img.src = imageUrl;
}

/**
 * Fetch the latest image from the API
 */
async function fetchLatestImage() {
  try {
    const response = await fetch(`${API_BASE_URL}/images/latest`);
    const data = await response.json();
    
    if (data.success && data.data) {
      displayImageUrl(data.data.url);
    } else {
      // No image found, show placeholder
      imagePlaceholder.style.display = 'flex';
      displayImage.style.display = 'none';
      hideLoading();
    }
  } catch (error) {
    console.error('Error fetching latest image:', error);
    // Don't show error on initial load, just show placeholder
    imagePlaceholder.style.display = 'flex';
    displayImage.style.display = 'none';
    hideLoading();
  }
}

/**
 * Submit a new image URL to the API
 * @param {string} url - The image URL to submit
 */
async function submitImageUrl(url) {
  try {
    // Disable submit button during request
    submitButton.disabled = true;
    submitButton.querySelector('.button-text').textContent = 'Sharing...';
    
    const response = await fetch(`${API_BASE_URL}/images`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url: url.trim() }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      showMessage('Image shared successfully! Everyone can see it now ✨', 'success');
      // Display the newly uploaded image
      displayImageUrl(url.trim());
      // Clear the input field
      imageUrlInput.value = '';
    } else {
      showMessage(data.error || 'Failed to share image. Please try again.', 'error');
    }
  } catch (error) {
    console.error('Error submitting image:', error);
    showMessage('Oops! Something went wrong. Please check your connection and try again. 💕', 'error');
  } finally {
    // Re-enable submit button
    submitButton.disabled = false;
    submitButton.querySelector('.button-text').textContent = 'Share Image';
  }
}

/**
 * Handle form submission
 */
imageForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideMessage();
  
  const url = imageUrlInput.value.trim();
  
  if (!url) {
    showMessage('Please enter an image URL 💕', 'error');
    return;
  }
  
  await submitImageUrl(url);
});

// Initialize: Load the latest image on page load
document.addEventListener('DOMContentLoaded', () => {
  fetchLatestImage();
});

