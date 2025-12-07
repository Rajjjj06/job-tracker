# Troubleshooting Guide

## Firebase Admin Not Initialized Error

If you see errors like:
```
FirebaseAppError: The default Firebase app does not exist. 
Make sure you call initializeApp() before using any of the Firebase services.
```

### Solution Steps:

1. **Check your `.env` file exists** in the `backend` directory:
   ```bash
   cd backend
   ls .env  # or dir .env on Windows
   ```

2. **Verify environment variables are set**:
   Run the check script:
   ```bash
   node check-firebase.js
   ```

3. **Make sure your `.env` file has these variables**:
   ```env
   FIREBASE_PROJECT_ID=e-commerce-8e418
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-yvy7q@e-commerce-8e418.iam.gserviceaccount.com
   FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...
   MONGODB_URI=mongodb://localhost:27017/job-tracker
   ```

4. **Restart your server** after making changes to `.env`:
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart
   npm run dev
   ```

## Empty Dashboard/Jobs Pages

If your Dashboard and Jobs pages are empty:

1. **Check if you're authenticated**:
   - Look for the user profile icon in the navbar
   - If not logged in, sign in with Google

2. **Check browser console** for errors:
   - Open DevTools (F12)
   - Check Console tab for API errors
   - Check Network tab to see if API calls are failing

3. **Check backend logs**:
   - Look for authentication errors
   - Look for database connection errors

4. **Verify MongoDB is running**:
   ```bash
   # Check if MongoDB service is running
   # On Windows: Check Services
   # On Mac/Linux: brew services list mongodb-community
   ```

5. **Test the API directly**:
   ```bash
   # Health check
   curl http://localhost:3000/health
   
   # With authentication (get token from browser localStorage)
   curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/jobs
   ```

## Common Issues

### CORS Errors
- **Error**: CORS policy blocked
- **Solution**: Check `FRONTEND_URL` in backend `.env` matches your frontend URL (usually `http://localhost:5173`)

### 401 Unauthorized
- **Error**: Invalid or expired token
- **Solution**: 
  - Sign out and sign back in
  - Clear browser localStorage
  - Check if Firebase Admin is initialized (see above)

### 500 Server Error
- **Error**: Internal Server Error
- **Solution**:
  - Check backend console for detailed error messages
  - Verify MongoDB connection
  - Verify Firebase Admin initialization

### Jobs Not Loading
- **Check**:
  1. Backend is running on port 3000
  2. Frontend API URL is correct in `.env`
  3. You're authenticated (check token in localStorage)
  4. Backend logs show successful authentication

## Debugging Steps

1. **Check server startup logs**:
   - You should see: `✓ Firebase Admin initialized successfully`
   - You should see: `MongoDB Connected: ...`

2. **Check frontend console**:
   - Look for network errors
   - Check if token is being sent

3. **Check backend console**:
   - Look for authentication errors
   - Look for database query errors

4. **Use the check script**:
   ```bash
   cd backend
   node check-firebase.js
   ```

## Still Having Issues?

1. Stop both frontend and backend servers
2. Check all environment variables are set
3. Restart MongoDB if needed
4. Clear browser cache and localStorage
5. Restart both servers
6. Try signing in again

