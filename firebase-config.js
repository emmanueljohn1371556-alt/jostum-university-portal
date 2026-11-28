
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
    getFirestore,
    doc,
    setDoc,
    getDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

// Replace "CEE 101" with your actual Firestore document ID
const courseRef = doc(db, "courses", "CEE 101");

await updateDoc(courseRef, {
  title: "Introduction to Civil Engineering",
  department: "Civil Engineering",
  creditUnits: 1
});

const firebaseConfig = {
    apiKey: "AIzaSyBOekE6Nxrz7HcW8IHXSP6nS6Szd9aBaXs",
    authDomain: "jostum-university-portal.firebaseapp.com",
    projectId: "jostum-university-portal",
    storageBucket: "jostum-university-portal.firebasestorage.app",
    messagingSenderId: "210029059240",
    appId: "1:210029059240:web:bab5f2cd1f7fc61a4ef69d",
    measurementId: "G-R661PK5RFM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    doc,
    setDoc,
    getDoc,
    collection,
    getDocs
};

