import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    firebase_uid: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
    },
    photoURL: {
      type: String,
      default: null,
    },
    memberSince: {
      type: Date,
      default: Date.now,
    },
    lastLogin: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes
userSchema.index({ firebase_uid: 1 });
userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);

export default User;

