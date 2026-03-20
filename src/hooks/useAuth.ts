import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export interface UserProfile {
  name: string;
  email: string;
  role: 'admin' | 'client';
  createdAt: any;
}

export function useAuth() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setProfile(userSnap.data() as UserProfile);
        } else {
          // Create new user profile
          const newProfile: UserProfile = {
            name: currentUser.displayName || 'Anonymous',
            email: currentUser.email || '',
            role: 'client', // Default role
            createdAt: serverTimestamp(),
          };
          
          // If it's the specific admin email, make them admin
          if (currentUser.email === 't6524961@gmail.com') {
            newProfile.role = 'admin';
          }
          
          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return {
    user,
    profile,
    isAdmin: profile?.role === 'admin',
    loading,
  };
}
