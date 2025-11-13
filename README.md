# Serenity Images Server - MongoDB

A RESTful API server for managing artwork and images, built with Node.js, Express, and MongoDB. This server provides endpoints for creating, reading, updating, and deleting artwork entries with image upload capabilities. The API includes security middleware to protect write operations while keeping read operations publicly accessible.

## 🚀 Features

- **Image Upload**: Upload and store artwork images with metadata
- **RESTful API**: Full CRUD operations for artwork management
- **MongoDB Integration**: Persistent storage using MongoDB with Mongoose ODM
- **API Key Authentication**: Secure write operations with API key middleware
- **Public Read Access**: GET endpoints are publicly accessible
- **CORS Enabled**: Cross-origin resource sharing support
- **File Upload Handling**: Multer middleware for multipart/form-data uploads
- **Error Handling**: Comprehensive error handling and validation

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Multer** - File upload middleware
- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request body parsing

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.x or higher recommended)
- **npm** (v8.x or higher) or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git** (for cloning the repository)

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd serenity-images-server-mongo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create environment file**
   Create a `.env` file in the root directory:

   ```env
   PORT=9000
   MONGODB_URL=your-mongodb-connection-string
   API_KEY=your-super-secret-api-key-here
   ```

4. **Set up MongoDB**

   - For local MongoDB: Ensure MongoDB is running on your machine
   - For MongoDB Atlas: Use your connection string from Atlas dashboard
   - Update `MONGODB_URL` in your `.env` file

5. **Create uploads directory**
   ```bash
   mkdir uploads
   ```
   This directory is used for temporary file storage during uploads.

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

| Variable      | Description                         | Required | Default |
| ------------- | ----------------------------------- | -------- | ------- |
| `PORT`        | Server port number                  | No       | 9000    |
| `MONGODB_URL` | MongoDB connection string           | Yes      | -       |
| `API_KEY`     | Secret API key for write operations | Yes      | -       |

### Example `.env` file:

```env
PORT=9000
MONGODB_URL=mongodb://localhost:27017/serenity-images
API_KEY=your-super-secret-api-key-change-this-in-production
```

### Generating a Secure API Key

You can generate a secure API key using:

**OpenSSL:**

```bash
openssl rand -hex 32
```

**Node.js:**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Online:** Use a secure random string generator (minimum 32 characters recommended)

## 🚀 Running the Server

### Development Mode (with auto-reload)

```bash
npm run server
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:9000` (or your configured PORT).

## 📚 API Documentation

### Base URL

```
http://localhost:9000
```

### Endpoints

#### 1. **Get All Artwork** (Public)

- **GET** `/artwork`
- **Description**: Retrieve all artwork entries
- **Authentication**: Not required
- **Response**: Array of artwork objects

**Example Request:**

```bash
curl http://localhost:9000/artwork
```

**Example Response:**

```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Beautiful Landscape",
    "keyword": "nature",
    "size": "16x20",
    "description": "A beautiful landscape painting",
    "price": 150,
    "medium": "Oil",
    "buy": "available",
    "podLink": "https://example.com/product",
    "img": {
      "data": "<base64-encoded-image>",
      "contentType": "image/jpeg"
    }
  }
]
```

#### 2. **Get Single Artwork** (Public)

- **GET** `/artwork/:id`
- **Description**: Retrieve a specific artwork by ID
- **Authentication**: Not required
- **Parameters**:
  - `id` (URL parameter) - MongoDB ObjectId

**Example Request:**

```bash
curl http://localhost:9000/artwork/507f1f77bcf86cd799439011
```

#### 3. **Create Artwork** (Protected)

- **POST** `/artwork`
- **Description**: Create a new artwork entry with image upload
- **Authentication**: Required (API Key)
- **Content-Type**: `multipart/form-data`
- **Headers**:
  - `x-api-key: your-api-key` (or `authorization: your-api-key`)

**Request Body (Form Data):**

- `testImage` (file) - Image file to upload
- `title` (string) - Artwork title
- `keyword` (string) - Search keywords
- `size` (string) - Artwork dimensions
- `description` (string) - Artwork description
- `price` (number) - Price
- `medium` (string) - Art medium (e.g., "Oil", "Watercolor")
- `buy` (string) - Purchase availability
- `podLink` (string) - Print-on-demand link

**Example Request (cURL):**

```bash
curl -X POST http://localhost:9000/artwork \
  -H "x-api-key: your-api-key" \
  -F "testImage=@/path/to/image.jpg" \
  -F "title=Beautiful Landscape" \
  -F "keyword=nature" \
  -F "size=16x20" \
  -F "description=A beautiful landscape" \
  -F "price=150" \
  -F "medium=Oil" \
  -F "buy=available" \
  -F "podLink=https://example.com/product"
```

**Example Request (JavaScript/Axios):**

```javascript
const formData = new FormData();
formData.append("testImage", fileInput.files[0]);
formData.append("title", "Beautiful Landscape");
formData.append("keyword", "nature");
formData.append("size", "16x20");
formData.append("description", "A beautiful landscape");
formData.append("price", 150);
formData.append("medium", "Oil");
formData.append("buy", "available");
formData.append("podLink", "https://example.com/product");

axios.post("http://localhost:9000/artwork", formData, {
  headers: {
    "x-api-key": "your-api-key",
    "Content-Type": "multipart/form-data",
  },
});
```

**Response:**

```
image is saved
```

#### 4. **Update Artwork** (Protected)

- **PUT** `/artwork/:id`
- **Description**: Update an existing artwork entry
- **Authentication**: Required (API Key)
- **Content-Type**: `application/json`
- **Headers**:
  - `x-api-key: your-api-key` (or `authorization: your-api-key`)

**Request Body (JSON):**

```json
{
  "title": "Updated Title",
  "price": 200,
  "description": "Updated description"
}
```

**Example Request:**

```bash
curl -X PUT http://localhost:9000/artwork/507f1f77bcf86cd799439011 \
  -H "x-api-key: your-api-key" \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title", "price": 200}'
```

**Example Request (JavaScript/Axios):**

```javascript
axios.put(
  "http://localhost:9000/artwork/507f1f77bcf86cd799439011",
  {
    title: "Updated Title",
    price: 200,
  },
  {
    headers: {
      "x-api-key": "your-api-key",
    },
  }
);
```

**Response:** Updated artwork object

#### 5. **Delete Artwork** (Protected)

- **DELETE** `/artwork/:id`
- **Description**: Delete an artwork entry
- **Authentication**: Required (API Key)
- **Headers**:
  - `x-api-key: your-api-key` (or `authorization: your-api-key`)

**Example Request:**

```bash
curl -X DELETE http://localhost:9000/artwork/507f1f77bcf86cd799439011 \
  -H "x-api-key: your-api-key"
```

**Example Request (JavaScript/Axios):**

```javascript
axios.delete("http://localhost:9000/artwork/507f1f77bcf86cd799439011", {
  headers: {
    "x-api-key": "your-api-key",
  },
});
```

**Response:**

```
deleted
```

### Authentication

Write operations (POST, PUT, DELETE) require an API key to be included in the request headers:

**Option 1: Custom Header (Recommended)**

```
x-api-key: your-api-key-here
```

**Option 2: Authorization Header**

```
authorization: your-api-key-here
```

**Error Responses:**

- **401 Unauthorized**: Invalid or missing API key

  ```json
  {
    "error": "Unauthorized: Invalid or missing API key"
  }
  ```

- **500 Internal Server Error**: API key not configured on server
  ```json
  {
    "error": "Server configuration error: API key not set"
  }
  ```

## 📁 Project Structure

```
serenity-images-server-mongo/
├── api/
│   ├── middleware/
│   │   └── apiKeyAuth.js      # API key authentication middleware
│   ├── models/
│   │   └── Artwork.js          # Mongoose schema for artwork
│   ├── routes/
│   │   └── artworkRoutes.js   # Artwork CRUD routes
│   └── server.js               # Express server configuration
├── uploads/                    # Temporary file upload directory
├── .env                        # Environment variables (not in git)
├── .gitignore                  # Git ignore file
├── index.js                    # Application entry point
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🔒 Security Considerations

1. **API Key Protection**

   - Never commit your `.env` file to version control
   - Use strong, randomly generated API keys
   - Rotate API keys periodically
   - Store API keys securely in production

2. **Environment Variables**

   - Keep sensitive data in `.env` file
   - Use different API keys for development and production
   - Never expose API keys in client-side code

3. **File Uploads**

   - Validate file types and sizes
   - Sanitize file names
   - Consider implementing file size limits
   - Store uploaded files securely

4. **Production Deployment**
   - Use HTTPS in production
   - Implement rate limiting
   - Add request validation
   - Monitor and log API usage
   - Keep dependencies updated

## 🧪 Testing the API

### Using cURL

**Test GET (No authentication needed):**

```bash
curl http://localhost:9000/artwork
```

**Test POST (Requires API key):**

```bash
curl -X POST http://localhost:9000/artwork \
  -H "x-api-key: your-api-key" \
  -F "testImage=@image.jpg" \
  -F "title=Test Artwork"
```

### Using Postman

1. Import the collection or create requests manually
2. For protected endpoints, add header:
   - Key: `x-api-key`
   - Value: Your API key from `.env`
3. For POST requests, use form-data body type

### Using JavaScript/React

**Setup Axios Instance:**

```javascript
// api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:9000",
  headers: {
    "x-api-key": process.env.REACT_APP_API_KEY,
  },
});

export default api;
```

**Usage:**

```javascript
import api from "./api";

// GET (no auth needed)
const fetchArtwork = async () => {
  const response = await api.get("/artwork");
  return response.data;
};

// POST (auth automatically included)
const createArtwork = async (formData) => {
  const response = await api.post("/artwork", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};
```

## 🐛 Troubleshooting

### Common Issues

**1. MongoDB Connection Error**

- Ensure MongoDB is running (local) or connection string is correct (Atlas)
- Check `MONGODB_URL` in `.env` file
- Verify network connectivity

**2. API Key Authentication Failing**

- Verify `API_KEY` is set in `.env` file
- Check that the header name matches (`x-api-key` or `authorization`)
- Ensure API key value matches exactly (no extra spaces)

**3. File Upload Issues**

- Ensure `uploads/` directory exists
- Check file size limits
- Verify `Content-Type` is `multipart/form-data`
- Check file field name is `testImage`

**4. Port Already in Use**

- Change `PORT` in `.env` file
- Or kill the process using the port:

  ```bash
  # Windows
  netstat -ano | findstr :9000
  taskkill /PID <PID> /F

  # Mac/Linux
  lsof -ti:9000 | xargs kill
  ```

**5. Module Not Found Errors**

- Run `npm install` to ensure all dependencies are installed
- Delete `node_modules` and `package-lock.json`, then reinstall

## 📝 Scripts

| Command          | Description                                                     |
| ---------------- | --------------------------------------------------------------- |
| `npm start`      | Start the server in production mode                             |
| `npm run server` | Start the server in development mode with nodemon (auto-reload) |

## 🔄 Dependencies

### Production Dependencies

- `express` - Web framework
- `mongoose` - MongoDB ODM
- `multer` - File upload handling
- `cors` - Cross-origin resource sharing
- `body-parser` - Request body parsing
- `dotenv` - Environment variable management

### Development Dependencies

- `nodemon` - Auto-reload during development

## 📄 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues, questions, or contributions, please open an issue on the repository.

## 🎯 Future Enhancements

- [ ] Image optimization and resizing
- [ ] Multiple image upload support
- [ ] Image deletion from storage
- [ ] Advanced search and filtering
- [ ] Pagination for GET endpoints
- [ ] Rate limiting
- [ ] Request validation middleware
- [ ] API documentation with Swagger/OpenAPI
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline

---

**Note**: This is a development server. For production deployment, ensure proper security measures, error handling, and monitoring are in place.
