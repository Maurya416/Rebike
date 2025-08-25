// src/lib/firebase.js
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail
} from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyBlRCbFQ1pRJ8uHEos2TICGbFsG0DPkFsA",
    authDomain: "rebike-727c2.firebaseapp.com",
    projectId: "rebike-727c2",
    storageBucket: "rebike-727c2.firebasestorage.app",
    messagingSenderId: "408159045596",
    appId: "1:408159045596:web:206145f3b8825dafccf119"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {
  auth,
  provider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail
};

