# Frontend-Backend Integration Guide

This document explains how the frontend and backend are integrated and work together.

## Overview

The frontend (React + Vite) communicates with the backend (Node.js + Express) through RESTful API endpoints. Authentication is handled via Firebase, and the Firebase ID token is sent with each API request.

## Architecture

```
Frontend (React) 
    ↓ (HTTP Requests with Firebase Token)
Backend (Express) 
    ↓ (Verifies Token with Firebase Admin)
MongoDB (Stores User, Job, Note data)
```

## Authentication Flow

1. User signs in with Google via Firebase Authentication (frontend)
2. Firebase returns ID token
3. Frontend stores token in localStorage as `firebase_token`
4. Frontend syncs user data with backend via `/api/auth/sync`
5. Backend verifies token and creates/updates user in MongoDB
6. All subsequent API requests include token in Authorization header

## API Integration

### Jobs API

**Frontend Context:** `frontend/src/context/JobContext.jsx`
- Fetches all jobs: `GET /api/jobs`
- Creates job: `POST /api/jobs`
- Updates job: `PATCH /api/jobs/:id`
- Deletes job: `DELETE /api/jobs/:id`

**Backend Controller:** `backend/controllers/jobsController.js`
- Handles all job CRUD operations
- Filters by user_id (automatic via auth middleware)
- Supports query parameters: `status`, `search`

### Notes API

**Frontend Component:** `frontend/src/pages/JobDetails.jsx`
- Fetches notes: `GET /api/notes/job/:jobId`
- Creates note: `POST /api/notes`
- Updates note: `PATCH /api/notes/:id`
- Deletes note: `DELETE /api/notes/:id`

**Backend Controller:** `backend/controllers/notesController.js`
- Handles all note CRUD operations
- Verifies job ownership before allowing note operations

### Auth API

**Frontend Context:** `frontend/src/context/AuthContext.jsx`
- Syncs user: `POST /api/auth/sync`
- Gets user profile: `GET /api/auth/me`

**Backend Controller:** `backend/controllers/authController.js`
- Creates/updates user in MongoDB
- Returns user profile data

## Configuration

### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/job-tracker
FIREBASE_PROJECT_ID=e-commerce-8e418
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-yvy7q@e-commerce-8e418.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...
FRONTEND_URL=http://localhost:5173
```

## Request/Response Flow

### Example: Creating a Job

1. **Frontend** (`JobContext.jsx`):
   ```javascript
   const response = await axiosInstance.post('/jobs', jobData);
   ```

2. **Axios Interceptor** (`utils/axios.js`):
   - Adds `Authorization: Bearer <firebase_token>` header
   - Sends request to `http://localhost:3000/api/jobs`

3. **Backend Route** (`routes/jobs.js`):
   - Validates authentication via `verifyToken` middleware
   - Validates request body via `validateJob` middleware
   - Calls controller

4. **Backend Controller** (`controllers/jobsController.js`):
   - Creates job in MongoDB with `user_id` from authenticated user
   - Returns created job

5. **Frontend**:
   - Updates local state with new job
   - Shows success toast

## Data Format

### Job Object

**Backend Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "user_id": "507f191e810c19729de860ea",
  "company": "Google",
  "role": "Software Engineer",
  "job_url": "https://...",
  "date_applied": "2024-01-15T00:00:00.000Z",
  "status": "applied",
  "salary_range": "$120k - $150k",
  "notes": "...",
  "interview_date": "2024-01-20T00:00:00.000Z",
  "interview_time": "14:00",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

**Frontend Usage:**
- Dates are automatically parsed by `new Date()`
- Displayed using `date-fns` format functions
- Forms use ISO date strings for input fields

## Error Handling

### Frontend
- Axios interceptors handle 401 errors (unauthorized)
- Automatically refreshes token or redirects to login
- Toast notifications for user feedback
- Console errors for debugging

### Backend
- Validation errors return 400 with error details
- Authentication errors return 401
- Not found errors return 404
- Server errors return 500

## CORS Configuration

The backend allows requests from the frontend origin:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
```

## Running the Application

### 1. Start Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs on `http://localhost:3000`

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

### 3. Access Application
Open `http://localhost:5173` in your browser

## Testing the Integration

1. **Health Check:**
   ```bash
   curl http://localhost:3000/health
   ```

2. **With Authentication:**
   - Sign in via frontend
   - Check browser DevTools Network tab
   - Verify `Authorization: Bearer <token>` header in requests
   - Check backend console for successful authentication logs

## Troubleshooting

### CORS Errors
- Verify `FRONTEND_URL` in backend `.env` matches frontend URL
- Check browser console for CORS error details

### Authentication Errors
- Verify Firebase Admin SDK is properly configured
- Check backend logs for token verification errors
- Ensure frontend is sending token in Authorization header

### API Connection Errors
- Verify backend is running on correct port
- Check `VITE_API_BASE_URL` in frontend `.env`
- Verify MongoDB connection in backend logs

### Date Format Issues
- Backend returns ISO date strings
- Frontend uses `new Date()` to parse
- Display formatting handled by `date-fns`

