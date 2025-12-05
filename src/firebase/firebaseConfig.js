import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUS9x0OkxAwj-rmv5V5DoJZayc8hBqZQA",
  authDomain: "ecommerce-react-30faf.firebaseapp.com",
  projectId: "ecommerce-react-30faf",
  storageBucket: "ecommerce-react-30faf.firebasestorage.app",
  messagingSenderId: "796242515672",
  appId: "1:796242515672:web:1e25adb737377f527a29ad"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
