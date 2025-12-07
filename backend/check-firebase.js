import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('\n=== Firebase Admin Configuration Check ===\n');

const requiredVars = ['FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'];
const missingVars = [];

requiredVars.forEach((varName) => {
  const value = process.env[varName];
  if (!value) {
    missingVars.push(varName);
    console.log(`✗ ${varName}: NOT SET`);
  } else {
    const displayValue = varName === 'FIREBASE_PRIVATE_KEY' 
      ? `${value.substring(0, 30)}...` 
      : value;
    console.log(`✓ ${varName}: ${displayValue}`);
  }
});

console.log('\n=== MongoDB Configuration ===\n');
const mongoUri = process.env.MONGODB_URI;
if (mongoUri) {
  console.log(`✓ MONGODB_URI: ${mongoUri.replace(/\/\/.*@/, '//***:***@')}`);
} else {
  console.log('✗ MONGODB_URI: NOT SET');
  missingVars.push('MONGODB_URI');
}

if (missingVars.length > 0) {
  console.log('\n❌ Missing required environment variables!');
  console.log('Please check your .env file.\n');
  process.exit(1);
} else {
  console.log('\n✅ All required environment variables are set!\n');
  
  // Try to initialize Firebase Admin
  try {
    import('./config/firebase-admin.js').then(() => {
      console.log('✅ Firebase Admin initialization check passed!\n');
    }).catch((error) => {
      console.error('❌ Firebase Admin initialization failed:', error.message);
      process.exit(1);
    });
  } catch (error) {
    console.error('❌ Error importing Firebase Admin:', error.message);
    process.exit(1);
  }
}

