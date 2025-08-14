// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDpLyw6xrby0Eco7q67JAGZP1lcFDF6M0U",
  authDomain: "pro-booster-app.firebaseapp.com",
  projectId: "pro-booster-app",
  storageBucket: "pro-booster-app.firebasestorage.app",
  messagingSenderId: "1093117842445",
  appId: "1:1093117842445:web:31f0583d176cd516b57144",
  measurementId: "G-B4JGGYK42M"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
