
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBvkmlkLpo2vyKUp2kpa83zVLfzGlAn-_k",
  authDomain: "jesus3-7b06f.firebaseapp.com",
  projectId: "jesus3-7b06f",
  storageBucket: "jesus3-7b06f.firebasestorage.app",
  messagingSenderId: "859818809875",
  appId: "1:859818809875:web:c2a6632ca533ad86fbbde6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);