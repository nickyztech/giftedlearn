import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyBiNoM4mNYnhbtQ2yQRE0u_gE-QSXywrH8",
authDomain: "giftedlearn.firebaseapp.com",
projectId: "giftedlearn",
storageBucket: "giftedlearn.firebasestorage.app",
messagingSenderId: "686637324227",
appId: "1:686637324227:web:723623d22d3e8cb19c0f76"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("Firebase Connected Successfully");
