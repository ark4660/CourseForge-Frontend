import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBT4w5fd6xo-mdmW4lIyWaQMCyXlf1eVTY",
  authDomain: "courseforge-27d5f.firebaseapp.com",
  projectId: "courseforge-27d5f",
  storageBucket: "courseforge-27d5f.firebasestorage.app",
  messagingSenderId: "139210951608",
  appId: "1:139210951608:web:fa013fc2583ff924211d4d",
  measurementId: "G-YR7YRX736V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export default app;