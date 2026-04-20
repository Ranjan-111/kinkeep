import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Replace this configuration object with your own Firebase project configuration.
const firebaseConfig = {
    apiKey: "AIzaSyBJju04DLDWw9GSSutH9iMmEM3d3RTlu74",
    authDomain: "kin-keep-36.firebaseapp.com",
    projectId: "kin-keep-36",
    storageBucket: "kin-keep-36.firebasestorage.app",
    messagingSenderId: "1067310731970",
    appId: "1:1067310731970:web:bc61042beb048ce01fa15b",
    measurementId: "G-ZP5WJGDM66"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
