import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDvNaGsvfF6g4zsiwlcEE9RfoZXrruq8Ig",
  authDomain: "mini-hackathon-2d04a.firebaseapp.com",
  projectId: "mini-hackathon-2d04a",
  storageBucket: "mini-hackathon-2d04a.firebasestorage.app",
  messagingSenderId: "780139381434",
  appId: "1:780139381434:web:2cef7ed94f966bf2a3b883",
  measurementId: "G-5CR0M91FLD"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
