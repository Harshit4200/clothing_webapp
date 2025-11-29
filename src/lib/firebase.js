import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// 1. Import getFirestore
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCLNHKYH-FPPFwB064SmYSvXl0zWaKvp9U",
  authDomain: "ecommerce-app-453cc.firebaseapp.com",
  projectId: "ecommerce-app-453cc",
  storageBucket: "ecommerce-app-453cc.firebasestorage.app",
  messagingSenderId: "502492985285",
  appId: "1:502492985285:web:7cd1c0ab32275e44cb7dac"
};
// ----------------------------------------------


// Initialize Firebase
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ... existing code ...
export const auth = getAuth(app);

// 2. Initialize Firestore and export it
export const db = getFirestore(app);
