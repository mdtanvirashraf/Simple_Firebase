// can not send to github repojetari

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD67aVk_nDEYaE_CE5Gf_vTou0FrfiT5P4",
    authDomain: "simple-firebase-auth-27fc4.firebaseapp.com",
    projectId: "simple-firebase-auth-27fc4",
    storageBucket: "simple-firebase-auth-27fc4.firebasestorage.app",
    messagingSenderId: "411821741789",
    appId: "1:411821741789:web:633bee15d0ed3ad92aed34"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);