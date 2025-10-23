// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_GLaVYswdImsU97CPlSNwXtH1MQGx7n0",
  authDomain: "login-auth-b2f06.firebaseapp.com",
  projectId: "login-auth-b2f06",
  storageBucket: "login-auth-b2f06.firebasestorage.app",
  messagingSenderId: "182590381755",
  appId: "1:182590381755:web:2ef90e2f1afb25563a939e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth()
export default app