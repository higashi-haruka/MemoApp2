// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyD85SIGIvKGaZ4ckHaBRhxg-D_A69h4N_U',
  authDomain: 'memoapp2-f366f.firebaseapp.com',
  projectId: 'memoapp2-f366f',
  storageBucket: 'memoapp2-f366f.firebasestorage.app',
  messagingSenderId: '379947616628',
  appId: '1:379947616628:web:7eb5aeb56f6b311ed88421',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
