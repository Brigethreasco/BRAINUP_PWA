import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDUyqJ1IS7RRwmmeSrlnRczF8Gg9BiXWaw",
  authDomain: "brainup-d9872.firebaseapp.com",
  projectId: "brainup-d9872",
  storageBucket: "brainup-d9872.firebasestorage.app",
  messagingSenderId: "530483502217",
  appId: "1:530483502217:web:5575c16d6993178f50fa58",
  measurementId: "G-W973D7MKYR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const analytics = getAnalytics(app);