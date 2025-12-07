import { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithPopup, 
  signOut as firebaseSignOut,
  onAuthStateChanged 
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import axiosInstance from '../utils/axios';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get Firebase ID token
          const token = await firebaseUser.getIdToken();
          // Store token for API calls
          localStorage.setItem('firebase_token', token);
          
          // Check if we have a stored member since date for this website
          const storedMemberSince = localStorage.getItem(`memberSince_${firebaseUser.uid}`);
          let memberSince = storedMemberSince;
          
          // If no stored date, this is their first login to THIS website - store current date
          if (!memberSince) {
            memberSince = new Date().toISOString();
            localStorage.setItem(`memberSince_${firebaseUser.uid}`, memberSince);
          }
          
          // Sync user with backend
          try {
            await axiosInstance.post('/auth/sync', {
              memberSince: memberSince,
            });
          } catch (syncError) {
            console.error('Error syncing user with backend:', syncError);
            // Continue even if sync fails
          }
          
          const userData = {
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
            photoURL: firebaseUser.photoURL,
            memberSince: memberSince,
          };
          setUser(userData);
        } catch (error) {
          console.error('Error processing auth state:', error);
          setUser(null);
        }
      } else {
        // User is signed out
        localStorage.removeItem('firebase_token');
        setUser(null);
      }
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      
      // Get Firebase ID token
      const token = await firebaseUser.getIdToken();
      localStorage.setItem('firebase_token', token);
      
      // Check if we have a stored member since date for this website
      const storedMemberSince = localStorage.getItem(`memberSince_${firebaseUser.uid}`);
      let memberSince = storedMemberSince;
      
      // If no stored date, this is their first login to THIS website - store current date
      if (!memberSince) {
        memberSince = new Date().toISOString();
        localStorage.setItem(`memberSince_${firebaseUser.uid}`, memberSince);
      }
      
      // Sync user with backend
      try {
        await axiosInstance.post('/auth/sync', {
          memberSince: memberSince,
        });
      } catch (syncError) {
        console.error('Error syncing user with backend:', syncError);
        // Continue even if sync fails
      }
      
      const userData = {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
        photoURL: firebaseUser.photoURL,
        memberSince: memberSince,
      };
      return { user: userData };
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      localStorage.removeItem('firebase_token');
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
