//ADD THIS LINE:
import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAtIZoZw-Vpi8vp1JrHG-2q1Yf66nBqG5w",
    authDomain: "lesson9-699f3.firebaseapp.com",
    projectId: "lesson9-699f3",
    storageBucket: "lesson9-699f3.firebasestorage.app",
    messagingSenderId: "1009443622541",
    appId: "1:1009443622541:web:0dae9535580410c4529cc4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//ADD THIS LINE:
export const db = getFirestore(app);