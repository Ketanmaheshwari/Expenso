import {getAuth, GoogleAuthProvider} from 'firebase/auth'

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDK-aDLxE_fvVDXbwus1orp6bDqQ2zkNI4",
  authDomain: "xpense-karanaswani.firebaseapp.com",
  projectId: "xpense-karanaswani",
  storageBucket: "xpense-karanaswani.firebasestorage.app",
  messagingSenderId: "481978690702",
  appId: "1:481978690702:web:19e3ac5ae4f5273149addf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}