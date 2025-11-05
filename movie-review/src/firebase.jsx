
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQZY_47lUbfUZvvwP9j35Z4fsV7XmAFIU",
  authDomain: "movie-review-458b1.firebaseapp.com",
  projectId: "movie-review-458b1",
  storageBucket: "movie-review-458b1.firebasestorage.app",
  messagingSenderId: "1019529944561",
  appId: "1:1019529944561:web:1e19c738e9f4e727797850",
  measurementId: "G-DK4XMNKGKD",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);