import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const firebaseConfig = {
    apiKey: "AIzaSyAp1o039c14mCjcvw5428jsSVBrbMnUiN0",
  authDomain: "menu-5dfdb.firebaseapp.com",
  databaseURL: "https://menu-5dfdb-default-rtdb.firebaseio.com",
  projectId: "menu-5dfdb",
  storageBucket: "menu-5dfdb.firebasestorage.app",
  messagingSenderId: "1015105197695",
  appId: "1:1015105197695:web:6f32e2476c08e4e60a914a",
  measurementId: "G-B699982CF5"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);