// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCT6k-_2a7aPlscn_4sHz5a7Uay34YVpps",
  authDomain: "freelance-marketplace-ap-bd8c8.firebaseapp.com",
  projectId: "freelance-marketplace-ap-bd8c8",
  storageBucket: "freelance-marketplace-ap-bd8c8.firebasestorage.app",
  messagingSenderId: "1097780950483",
  appId: "1:1097780950483:web:c77a2c02f73689031aeb26"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);