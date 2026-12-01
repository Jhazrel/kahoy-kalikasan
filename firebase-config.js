// ==========================================
// 🔥 FIREBASE CONFIGURATION — Kahoy at Kalikasan
// ==========================================

// Import Firebase functions using CDN URLs (works directly in browser — no npm needed)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// 👇 YOUR FIREBASE CONFIG — already filled in! ✅
const firebaseConfig = {
  apiKey: "AIzaSyDTZh8k0MwAyURkQxeGAbMeYrR-qoF22Zc",
  authDomain: "kahoy-kalikasan.firebaseapp.com",
  projectId: "kahoy-kalikasan",
  storageBucket: "kahoy-kalikasan.firebasestorage.app",
  messagingSenderId: "1067616181345",
  appId: "1:1067616181345:web:da1372eb128c53955b9e20",
  measurementId: "G-5MWW476BN1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Export so other files can use the database
export { db };