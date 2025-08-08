import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    "projectId": "cartelbarber",
    "appId": "1:781830678185:web:b9a8982bda2dd858d16bb8",
    "storageBucket": "cartelbarber.firebasestorage.app",
    "apiKey": "AIzaSyAw-U-suoGaI3YDHCJisBqKPs65_Kv3nUQ",
    "authDomain": "cartelbarber.firebaseapp.com",
    "measurementId": "",
    "messagingSenderId": "781830678185"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
