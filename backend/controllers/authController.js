import User from '../models/User.js';

// Get current user profile
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findOne({ firebase_uid: req.user.firebase_uid });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      id: user._id,
      firebase_uid: user.firebase_uid,
      email: user.email,
      name: user.name,
      photoURL: user.photoURL,
      memberSince: user.memberSince,
      lastLogin: user.lastLogin,
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ message: 'Error fetching user profile' });
  }
};

// Sync user data (called after Firebase authentication)
export const syncUser = async (req, res) => {
  try {
    const { memberSince } = req.body;

    const user = await User.findOne({ firebase_uid: req.user.firebase_uid });

    if (user) {
      // Update existing user
      user.lastLogin = new Date();
      if (memberSince && !user.memberSince) {
        user.memberSince = new Date(memberSince);
      }
      await user.save();

      return res.json({
        id: user._id,
        firebase_uid: user.firebase_uid,
        email: user.email,
        name: user.name,
        photoURL: user.photoURL,
        memberSince: user.memberSince,
        lastLogin: user.lastLogin,
      });
    } else {
      // Create new user
      const newUser = await User.create({
        firebase_uid: req.user.firebase_uid,
        email: req.user.email,
        name: req.user.name,
        photoURL: req.user.photoURL || null,
        memberSince: memberSince ? new Date(memberSince) : new Date(),
        lastLogin: new Date(),
      });
      
      return res.status(201).json({
        id: newUser._id,
        firebase_uid: newUser.firebase_uid,
        email: newUser.email,
        name: newUser.name,
        photoURL: newUser.photoURL,
        memberSince: newUser.memberSince,
        lastLogin: newUser.lastLogin,
      });
    }
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ message: 'Error syncing user data' });
  }
};

