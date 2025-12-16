// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAjk4HRIdrRt-CS9C_lYkvQRBmCAkW4xbw",
  authDomain: "dragon-news-project-ab5ff.firebaseapp.com",
  projectId: "dragon-news-project-ab5ff",
  storageBucket: "dragon-news-project-ab5ff.firebasestorage.app",
  messagingSenderId: "375268484526",
  appId: "1:375268484526:web:e19e1297016eaf84db543f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;