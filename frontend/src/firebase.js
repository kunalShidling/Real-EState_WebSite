// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:
    "AIzaSyBnFMOGIxJB22JmJRqEQ3kSgdeeCKN8298" ||
    import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "realestate-462cf.firebaseapp.com",
  projectId: "realestate-462cf",
  storageBucket: "realestate-462cf.appspot.com",
  messagingSenderId: "431917210739",
  appId: "1:431917210739:web:d955b857ff7d3c3b5dde06",
  measurementId: "G-V0E6HLH27S",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
