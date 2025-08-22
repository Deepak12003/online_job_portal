
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyATt_HswXkNTn8LpZBxGwo2G5mTjtbeguo",
  authDomain: "online-job-portal-24303.firebaseapp.com",
  projectId: "online-job-portal-24303",
  storageBucket: "online-job-portal-24303.firebasestorage.app",
  messagingSenderId: "885659096464",
  appId: "1:885659096464:web:3205d03343f6a4efe44f15",
  measurementId: "G-0QY7R913KD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export {db};