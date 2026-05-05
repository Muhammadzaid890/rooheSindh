import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyB2tZXYUy-63RXn23lhs0rrcevCPtJESh4",
  authDomain: "roohesindh-6f42d.firebaseapp.com",
  projectId: "roohesindh-6f42d",
  storageBucket: "roohesindh-6f42d.firebasestorage.app",
  messagingSenderId: "455621480144",
  appId: "1:455621480144:web:00b76406b1aafea74698d5",
  measurementId: "G-1MCB1PT0LY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inko export kar rahe hain taake poori website mein use kar saken
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;