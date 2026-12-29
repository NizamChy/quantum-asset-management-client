import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { useEffect, useState, type ReactNode } from "react";
import { auth } from "@/lib/firebase";
import { queryClient } from "@/lib/queryClient";
import { AuthContext, type AuthState } from "./context";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [, setProfileVersion] = useState(0);

  useEffect(
    () =>
      onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
        // One person's requests must not be shown to the next.
        if (!currentUser) queryClient.removeQueries({ queryKey: ["private"] });
      }),
    [],
  );

  // Only the first load uses `loading`: a failed sign-in never reaches onAuthStateChanged,
  // so setting it here would leave private pages spinning forever.
  const value: AuthState = {
    user,
    loading,
    createUser: (email, password) => createUserWithEmailAndPassword(auth, email, password),
    signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
    logOut: () => signOut(auth),
    refreshUser: () => setProfileVersion((version) => version + 1),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
