// firebase-config.js
// Import Firestore modules (bukan Realtime Database)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCrzqxMdqVKQgIyWgzWfQFhmopMX_eIaCo",
    authDomain: "aplikasi-nilai-mahasiswa.firebaseapp.com",
    projectId: "aplikasi-nilai-mahasiswa",
    storageBucket: "aplikasi-nilai-mahasiswa.firebasestorage.app",
    messagingSenderId: "725591870063",
    appId: "1:725591870063:web:9fc76d5614818f32849b9a",
    measurementId: "G-D48LC7PED6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (BUKAN getDatabase!)
const db = getFirestore(app);

// Export database untuk digunakan di file lain
export { db };