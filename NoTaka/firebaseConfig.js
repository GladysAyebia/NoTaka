// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDC09sfJkCYdmOKfkTAwh_HbLt0yY7E8Dw",
  authDomain: "notaka-6411e.firebaseapp.com",
  projectId: "notaka-6411e",
  storageBucket: "notaka-6411e.firebasestorage.app",
  messagingSenderId: "935049212661",
  appId: "1:935049212661:web:fcac341528dca289e20bbc",
  measurementId: "G-XQ9ZNC74ZW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);