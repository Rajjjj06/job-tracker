# Backend API for Job Tracker

Backend API built with Node.js, Express, MongoDB, and Firebase Admin SDK.

## Features

- Firebase Authentication integration
- User data synchronization to MongoDB
- Job management (CRUD operations)
- Notes management (CRUD operations)
- RESTful API endpoints
- Authentication middleware

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** with **Mongoose** - Database
- **Firebase Admin SDK** - Token verification
- **express-validator** - Request validation
- **CORS** - Cross-origin resource sharing

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/job-tracker
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/job-tracker?retryWrites=true&w=majority

# Firebase Admin SDK Configuration
# Option 1: Use service account JSON as a single environment variable (recommended for production)
# FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"your-project-id",...}

# Option 2: Use individual environment variables (for easier setup)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour Private Key Here\n-----END PRIVATE KEY-----\n"
```

### 3. Firebase Admin Setup

#### Option 1: Service Account Key (Recommended for Production)

1. Go to Firebase Console > Project Settings > Service Accounts
2. Click "Generate New Private Key"
3. Download the JSON file
4. Convert the JSON to a string and set it as `FIREBASE_SERVICE_ACCOUNT_KEY` in your `.env` file

#### Option 2: Individual Environment Variables

1. Go to Firebase Console > Project Settings > Service Accounts
2. Copy the Project ID, Client Email, and Private Key
3. Set them in your `.env` file

#### Option 3: Application Default Credentials (For Local Development)

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Run: `firebase login:ci`
3. This will use Application Default Credentials automatically

### 4. MongoDB Setup

#### Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/job-tracker`

#### MongoDB Atlas (Cloud)

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Get your connection string and update `MONGODB_URI` in `.env`

### 5. Run the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### Authentication

- `GET /api/auth/me` - Get current user profile
- `POST /api/auth/sync` - Sync user data after Firebase authentication

### Jobs

- `GET /api/jobs` - Get all jobs for authenticated user
  - Query params: `status`, `search`
- `GET /api/jobs/:id` - Get a single job by ID
- `POST /api/jobs` - Create a new job
- `PUT /api/jobs/:id` - Update a job (full update)
- `PATCH /api/jobs/:id` - Update a job (partial update)
- `DELETE /api/jobs/:id` - Delete a job

### Notes

- `GET /api/notes/job/:jobId` - Get all notes for a specific job
- `GET /api/notes/:id` - Get a single note by ID
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note (full update)
- `PATCH /api/notes/:id` - Update a note (partial update)
- `DELETE /api/notes/:id` - Delete a note

## Authentication

All endpoints (except `/health`) require authentication. Include the Firebase ID token in the request header:

```
Authorization: Bearer <firebase-id-token>
```

The token should be obtained from the frontend after Firebase authentication.

## Data Models

### User

```javascript
{
  firebase_uid: String (unique),
  email: String,
  name: String,
  photoURL: String,
  memberSince: Date,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Job

```javascript
{
  user_id: ObjectId (ref: User),
  company: String,
  role: String,
  job_url: String,
  date_applied: Date,
  status: Enum ['wishlist', 'applied', 'interview', 'offer', 'rejected'],
  salary_range: String,
  notes: String,
  interview_date: Date,
  interview_time: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Note

```javascript
{
  job_id: ObjectId (ref: Job),
  user_id: ObjectId (ref: User),
  content: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Project Structure

```
backend/
├── config/
│   ├── database.js          # MongoDB connection
│   └── firebase-admin.js    # Firebase Admin SDK setup
├── controllers/
│   ├── authController.js    # Authentication controller logic
│   ├── jobsController.js    # Job controller logic
│   └── notesController.js   # Note controller logic
├── middleware/
│   ├── auth.js              # Authentication middleware
│   ├── validators.js        # Validation rules
│   └── handleValidationErrors.js  # Validation error handler
├── models/
│   ├── User.js              # User model
│   ├── Job.js               # Job model
│   └── Note.js              # Note model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── jobs.js              # Job routes
│   └── notes.js             # Note routes
├── index.js                 # Main server file
├── package.json
└── README.md
```

## Health Check

The server includes a health check endpoint:

```bash
GET /health
```

Returns: `{ status: 'OK', message: 'Server is running' }`

