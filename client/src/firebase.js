import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAS3fmJJg1KGE99n3ZlVk-tUPI6-No7cjs",
    authDomain: "social-media-app-f1771.firebaseapp.com",
    projectId: "social-media-app-f1771",
    storageBucket: "social-media-app-f1771.firebasestorage.app",
    messagingSenderId: "348048183720",
    appId: "1:348048183720:web:4a932550ca04a6f4910d9d",
    measurementId: "G-GP4YXRY6BQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
