import admin from '../config/firebase-admin.js';
import User from '../models/User.js';

// Middleware to verify Firebase ID token
export const verifyToken = async (req, res, next) => {
  try {
    // Check if Firebase Admin is initialized
    try {
      const app = admin.app();
      if (!app) {
        throw new Error('Firebase Admin app not found');
      }
    } catch (error) {
      console.error('Firebase Admin not initialized:', error.message);
      console.error('Please check your .env file and restart the server');
      return res.status(500).json({ 
        message: 'Server configuration error. Firebase Admin not initialized. Please check server logs.' 
      });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split('Bearer ')[1];

    // Verify the token with Firebase Admin
    const decodedToken = await admin.auth().verifyIdToken(token);

    // Get or create user in MongoDB
    let user = await User.findOne({ firebase_uid: decodedToken.uid });

    if (!user) {
      // Create new user if doesn't exist
      user = await User.create({
        firebase_uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || decodedToken.email?.split('@')[0] || 'User',
        photoURL: decodedToken.picture || null,
        memberSince: new Date(),
        lastLogin: new Date(),
      });
    } else {
      // Update last login
      user.lastLogin = new Date();
      // Update user info if changed
      if (decodedToken.name && user.name !== decodedToken.name) {
        user.name = decodedToken.name;
      }
      if (decodedToken.picture && user.photoURL !== decodedToken.picture) {
        user.photoURL = decodedToken.picture;
      }
      await user.save();
    }

    // Attach user info to request
    req.user = {
      firebase_uid: decodedToken.uid,
      email: decodedToken.email,
      mongoUserId: user._id,
      name: user.name,
      photoURL: user.photoURL,
    };

    next();
  } catch (error) {
    console.error('Error verifying token:', error);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

