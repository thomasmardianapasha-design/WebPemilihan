
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import { getFirestore } from
"https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import { getStorage } from
"https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAmMrw7cSSSZV4K8nFLUlkCgzJPs8-zMyo",
  authDomain: "e-voting-402c2.firebaseapp.com",
  projectId: "e-voting-402c2",
  storageBucket: "e-voting-402c2.firebasestorage.app",
  messagingSenderId: "734837426143",
  appId: "1:734837426143:web:667e9dce3e2ce60cb4666a",
  measurementId: "G-DQFP3VBK46"
};

export const firebaseConfigured =
    firebaseConfig.apiKey !== "TEMPEL_API_KEY_KAMU";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("Firebase berhasil diinisialisasi!");
