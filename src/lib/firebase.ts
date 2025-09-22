
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-7376850351-7719a",
  appId: "1:1070971818621:web:0fa24c6964786b3a47d714",
  apiKey: "AIzaSyAIj5EvzWqFt0qcydBsq82Ittkc6wp6t2o",
  authDomain: "studio-7376850351-7719a.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1070971818621"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
