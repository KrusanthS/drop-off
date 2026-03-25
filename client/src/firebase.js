// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJMn9gfG5dFovhVsvbP8wV7UmHQKmpdG0",
  authDomain: "rough-49a65.firebaseapp.com",
  projectId: "rough-49a65",
  storageBucket: "rough-49a65.firebasestorage.app",
  messagingSenderId: "600740394308",
  appId: "1:600740394308:web:88c66b782e733ebd5a9311",
  measurementId: "G-KNJMGR95PL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = getAnalytics(app);