# 🌸 Cute Image Sharing Site

A production-ready, adorable web application for sharing beautiful images with a soft, pastel aesthetic.

## ✨ Features

- 🖼️ **Image URL Sharing**: Submit image URLs that are stored persistently
- 💾 **Persistent Storage**: SQLite database for reliable data storage
- 🎨 **Beautiful Design**: Soft pastel pink theme with gentle animations
- 📱 **Fully Responsive**: Optimized for both desktop and mobile devices
- ⚡ **Production Ready**: Clean architecture, error handling, and environment configuration

## 🏗️ Architecture

The project follows a clean, modular architecture with clear separation of concerns:

```
cutesite/
├── backend/           # Backend server code
│   ├── config/       # Database configuration
│   ├── controllers/  # Request handlers
│   ├── models/       # Data models
│   ├── routes/       # API routes
│   ├── services/     # Business logic
│   └── server.js     # Express server
├── frontend/         # Frontend code
│   ├── scripts/      # JavaScript files
│   ├── styles/       # CSS files
│   └── index.html    # Main HTML file
├── data/             # SQLite database (created automatically)
├── .env              # Environment variables (create from .env.example)
├── package.json      # Node.js dependencies
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd cutesite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   The `.env` file will be created with default values. You can modify it if needed:
   ```env
   PORT=3000
   NODE_ENV=production
   DB_PATH=./data/images.db
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📦 Project Structure Details

### Backend

- **`server.js`**: Main Express server setup with middleware and route configuration
- **`config/database.js`**: SQLite database initialization and connection
- **`models/ImageModel.js`**: Database operations for images
- **`services/ImageService.js`**: Business logic including URL validation
- **`controllers/ImageController.js`**: HTTP request/response handling
- **`routes/imageRoutes.js`**: API endpoint definitions

### Frontend

- **`index.html`**: Main HTML structure with semantic markup
- **`styles/main.css`**: Complete styling with CSS variables, responsive design, and animations
- **`scripts/main.js`**: Client-side JavaScript for form handling and API communication

## 🔌 API Endpoints

### POST `/api/images`
Save a new image URL.

**Request Body:**
```json
{
  "url": "https://example.com/image.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://example.com/image.jpg",
    "created_at": "2024-01-01T00:00:00.000Z"
  },
  "message": "Image URL saved successfully"
}
```

### GET `/api/images/latest`
Get the most recently saved image.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://example.com/image.jpg",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🎨 Design Philosophy

The design follows a "cute and cozy" aesthetic with:

- **Soft pastel colors**: Primarily light pink with lavender accents
- **Gentle gradients**: Subtle color transitions for depth
- **Rounded corners**: Smooth, friendly shapes
- **Soft shadows**: Light, diffused shadows for elevation
- **Smooth animations**: Gentle transitions and micro-interactions
- **Warm micro-copy**: Friendly, caring language throughout

## 📱 Responsive Design

The application is fully responsive with optimized experiences for:

- **Desktop**: Balanced spacing, standard UI sizes
- **Tablet**: Adjusted spacing and font sizes
- **Mobile**: Larger touch targets, increased spacing, vertical stacking

## 🔒 Security & Best Practices

- Input validation for image URLs
- SQL injection prevention (using parameterized queries)
- CORS configuration
- Error handling at all layers
- Environment-based configuration
- Clean, commented code following best practices

## 🚢 Deployment

This application is ready for production deployment. Common deployment options:

### Option 1: VPS/Server
1. Copy files to your server
2. Install Node.js and npm
3. Run `npm install`
4. Set up environment variables
5. Start with `npm start` or use PM2 for process management

### Option 2: Heroku
1. Add a `Procfile` with: `web: node backend/server.js`
2. Deploy via Heroku CLI or GitHub integration
3. Set environment variables in Heroku dashboard

### Option 3: Docker

#### Using Docker directly:

1. **Build the Docker image**
   ```bash
   docker build -t cutesite .
   ```

2. **Run the container**
   ```bash
   docker run -d \
     -p 3000:3000 \
     -v $(pwd)/data:/app/data \
     --name cutesite \
     cutesite
   ```

3. **Access the application**
   Open `http://localhost:3000` in your browser

#### Using Docker Compose with Caddy (recommended):

The project is configured to run with **Caddy** as a reverse proxy, providing automatic HTTPS and serving the application on `https://cutesoft.online`.

**Prerequisites:**
- Domain `cutesoft.online` should point to your server's IP address
- Ports 80 and 443 should be open on your server

1. **Start the application**
   ```bash
   docker-compose up -d
   ```

2. **View logs**
   ```bash
   # All services
   docker-compose logs -f
   
   # Just Caddy
   docker-compose logs -f caddy
   
   # Just application
   docker-compose logs -f cutesite
   ```

3. **Stop the application**
   ```bash
   docker-compose down
   ```

4. **Rebuild after changes**
   ```bash
   docker-compose up -d --build
   ```

**What's included:**
- **Caddy**: Web server with automatic HTTPS (Let's Encrypt)
- **Reverse Proxy**: Caddy proxies requests to the Node.js application
- **Automatic SSL**: Certificates are automatically obtained and renewed
- **Health Checks**: Built-in health monitoring
- **Logging**: Access logs stored in `./logs/` directory
- **Database Persistence**: SQLite database persisted in `./data/` directory

The application will be accessible at `https://cutesoft.online` once the domain DNS is properly configured.

## 🛠️ Development

The codebase is structured for easy maintenance and extension:

- **Modular architecture**: Easy to add new features
- **Separation of concerns**: Clear boundaries between layers
- **Error handling**: Comprehensive error handling at all levels
- **Code comments**: Well-documented code for maintainability

## 📝 License

MIT License - feel free to use this project for your own purposes!

## 💕 Enjoy!

Thank you for using this cute image sharing site! We hope it brings a smile to your face. ✨

