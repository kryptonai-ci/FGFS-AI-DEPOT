import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAo0oM8hqilIHQjH7_i-vtRUzhdin9zqRc",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "fgfs-ai.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "fgfs-ai",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "fgfs-ai.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "310195780866",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:310195780866:web:79a428b77ecc60b75b561b",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-TCQ81BVCJS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
