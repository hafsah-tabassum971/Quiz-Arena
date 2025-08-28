// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCwq8TRKkysMCKG4J0riiLjffzdlhrrbg0",
//   authDomain: "quiz-app-5df68.firebaseapp.com",
//   projectId: "quiz-app-5df68",
//   storageBucket: "quiz-app-5df68.firebasestorage.app",
//   messagingSenderId: "464576057596",
//   appId: "1:464576057596:web:3fc4d13d972051dbd58779",
//   measurementId: "G-PGM3CSYKKZ"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCwq8TRKkysMCKG4J0riiLjffzdlhrrbg0",
  authDomain: "quiz-app-5df68.firebaseapp.com",
  projectId: "quiz-app-5df68",
  storageBucket: "quiz-app-5df68.appspot.com",  // ✅ fixed typo (.app → .appspot.com)
  messagingSenderId: "464576057596",
  appId: "1:464576057596:web:3fc4d13d972051dbd58779",
  measurementId: "G-PGM3CSYKKZ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Setup Authentication
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

