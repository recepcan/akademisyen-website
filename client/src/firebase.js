// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
     authDomain: "rehberlikpskdan.firebaseapp.com",
  projectId: "rehberlikpskdan",
  storageBucket: "rehberlikpskdan.firebasestorage.app",
  messagingSenderId: "234277456982",
  appId: "1:234277456982:web:786483a7907a732e017ff7"
  };
  
  // Initialize Firebase
 export const app = initializeApp(firebaseConfig);

