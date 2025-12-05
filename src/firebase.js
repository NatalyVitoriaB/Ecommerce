
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDu0vw3FrkP6hLJbsb-ZxnwtgYmEhMJrM8",
  authDomain: "e-commerce-8cdef.firebaseapp.com",
  projectId: "e-commerce-8cdef",
  storageBucket: "e-commerce-8cdef.firebasestorage.app",
  messagingSenderId: "919160178960",
  appId: "1:919160178960:web:98ab7026a64622cfe17d95"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");

