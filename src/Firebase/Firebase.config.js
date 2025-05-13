// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzeRMZhMa5_cqhNOgH7J62NzqqUzLS6aE",
  authDomain: "appstore-f07a5.firebaseapp.com",
  projectId: "appstore-f07a5",
  storageBucket: "appstore-f07a5.firebasestorage.app",
  messagingSenderId: "946829903862",
  appId: "1:946829903862:web:cb1a81b4726acfc5e8e9d7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;