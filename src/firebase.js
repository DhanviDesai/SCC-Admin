// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDu0ncmdDse7QY199MMx8_EUSUksJ0Nw2c",
  authDomain: "swedishcc-db52c.firebaseapp.com",
  projectId: "swedishcc-db52c",
  storageBucket: "swedishcc-db52c.firebasestorage.app",
  messagingSenderId: "653969512016",
  appId: "1:653969512016:web:808d4c232a8193be722355",
  measurementId: "G-GH64Q78JSS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

let currentUser = null;
export const setUser = (user) => {
  currentUser = user;
};

export const getToken = async () => {
  return await currentUser.getIdToken();
};