import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables FIRST before checking them
dotenv.config();

// Get the current directory (ES modules way)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Check if Firebase Admin is already initialized (to avoid re-initialization errors)
let isInitialized = false;
let initError = null;

try {
  // Check if app already exists
  admin.app();
  isInitialized = true;
  console.log('✓ Firebase Admin already initialized');
} catch (error) {
  // App doesn't exist, need to initialize
  isInitialized = false;
}

// Initialize Firebase Admin SDK
if (!isInitialized) {
  let serviceAccount = null;

  // First, try to read from JSON file (more reliable)
  try {
    const jsonPath = join(__dirname, '..', 'e-commerce-8e418-firebase-adminsdk-yvy7q-181db849d1.json');
    const serviceAccountJson = JSON.parse(readFileSync(jsonPath, 'utf8'));
    serviceAccount = {
      projectId: serviceAccountJson.project_id,
      clientEmail: serviceAccountJson.client_email,
      privateKey: serviceAccountJson.private_key,
    };
    console.log('✓ Using Firebase credentials from JSON file');
  } catch (error) {
    // JSON file not found, try environment variables
    console.log('JSON file not found, trying environment variables...');
  }

  // Fallback: Try to use environment variables if JSON file doesn't exist
  if (!serviceAccount) {
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY;

    if (projectId && clientEmail && privateKey) {
      // Clean up the private key - replace escaped newlines with actual newlines
      let cleanedPrivateKey = privateKey.replace(/\\n/g, '\n');
      
      serviceAccount = {
        projectId: projectId,
        clientEmail: clientEmail,
        privateKey: cleanedPrivateKey,
      };
      console.log('✓ Using Firebase credentials from environment variables');
    }
  }

  // Initialize Firebase Admin
  if (serviceAccount) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      
      isInitialized = true;
      console.log('✓ Firebase Admin initialized successfully');
      console.log(`  Project ID: ${serviceAccount.projectId}`);
    } catch (error) {
      initError = error;
      console.error('✗ Failed to initialize Firebase Admin:', error.message);
      if (error.code === 'app/duplicate-app') {
        console.error('  Firebase Admin is already initialized');
        isInitialized = true;
      }
    }
  } else {
    console.error('✗ Firebase Admin credentials missing');
    console.error('  Please set environment variables in .env file or provide JSON file');
    console.error('  Required variables:');
    console.error('    - FIREBASE_PROJECT_ID');
    console.error('    - FIREBASE_CLIENT_EMAIL');
    console.error('    - FIREBASE_PRIVATE_KEY');
    initError = new Error('Firebase Admin credentials missing');
  }
}

// Export admin and initialization status
export default admin;
export { isInitialized, initError };
