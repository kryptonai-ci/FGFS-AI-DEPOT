import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  User, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut,
  signInWithEmailAndPassword
} from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  is2FAVerified: boolean;
  login: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  verify2FA: (code: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [is2FAVerified, setIs2FAVerified] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      
      if (user) {
        // Enforce Super Admin by email for now
        const superAdminEmails = ['krypton.ai2026@gmail.com'];
        
        // In a real scenario, we check Firestore role
        const userRef = doc(db, 'users', user.uid);
        let userSnap;
        try {
          userSnap = await getDoc(userRef);
        } catch (error: any) {
          console.error("Error fetching user profile:", error);
          // If read fails, we fallback to hardcoded admin check
        }
        
        let role = 'viewer';
        if (userSnap && userSnap.exists()) {
          role = userSnap.data().role;
        } else if (superAdminEmails.includes(user.email || '')) {
          role = 'super_admin';
        }

        const isSuper = role === 'super_admin';
        setIsAdmin(isSuper);

        // Sync user to Firestore
        try {
          await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            lastLogin: new Date().toISOString(),
            role: role
          }, { merge: true });
        } catch (error: any) {
          if (error.code === 'permission-denied') {
            const isUnverified = !user.emailVerified;
            const errorInfo = {
              error: error.message,
              suggestion: isUnverified ? "Your email is not verified. Please check your inbox or use Google Login." : "Check if Firestore Rules are deployed in the Firebase Console.",
              operationType: 'write',
              path: `users/${user.uid}`,
              authInfo: {
                userId: user.uid,
                email: user.email || '',
                emailVerified: user.emailVerified,
                isAnonymous: user.isAnonymous,
                providerInfo: user.providerData.map(p => ({
                  providerId: p.providerId,
                  displayName: p.displayName || '',
                  email: p.email || ''
                }))
              }
            };
            console.error("Firestore Permission Denied:", JSON.stringify(errorInfo, null, 2));
          } else {
            console.error("Error syncing user to Firestore:", error);
          }
        }
      } else {
        setIsAdmin(false);
        setIs2FAVerified(false);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const loginWithEmail = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const verify2FA = async (code: string) => {
    // Simulated 2FA verification code '123456'
    if (code === '123456') {
      setIs2FAVerified(true);
      return true;
    }
    return false;
  };

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin, is2FAVerified, login, loginWithEmail, verify2FA, logout }}>
      {children}
      {user && !loading && (
        <div id="firestore-permission-checker" className="hidden" />
      )}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
