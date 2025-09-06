
// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: 'drishti-command-wtmjm',
  appId: '1:71505144415:web:4d29a90e0866111bb709ea',
  storageBucket: 'drishti-command-wtmjm.firebasestorage.app',
  apiKey: 'AIzaSyDkWZ4w--SwRf0b171rT3Wwg878Es5Y5Js',
  authDomain: 'drishti-command-wtmjm.firebaseapp.com',
  messagingSenderId: '71505144415',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
