import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase";

export const signInWithGoogle = async (returnTo: string) => {
  await signInWithPopup(auth, new GoogleAuthProvider());
  return returnTo;
};
