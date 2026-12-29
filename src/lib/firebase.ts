import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// These values are public by design: every visitor's browser receives them.
// Kept in the code so that a build can never go out without them.
const app = initializeApp({
  apiKey: "AIzaSyD39KlkuhSCA6RUhzGware_ypy_l8XVbNQ",
  authDomain: "quantum-asset.firebaseapp.com",
  projectId: "quantum-asset",
  storageBucket: "quantum-asset.appspot.com",
  messagingSenderId: "292344624173",
  appId: "1:292344624173:web:da143b9dbdb9ab08ba74a4",
});

export const auth = getAuth(app);
