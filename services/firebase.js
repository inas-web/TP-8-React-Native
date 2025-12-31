import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDn5JmAi0t0Rq4pS9eYupxiip6-MayB1W4",
  authDomain: "monapp-e7d38.firebaseapp.com",
  projectId: "monapp-e7d38",
  storageBucket: "monapp-e7d38.firebasestorage.app",
  messagingSenderId: "164551500506",
  appId: "1:164551500506:web:842642d47206a8c320bbe3"
};

// Initialiser Firebase
let app;
let auth;
let db;

try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase initialisé avec succès");
} catch (error) {
    console.error("Erreur d'initialisation Firebase:", error);
}

export { app, auth, db };