import type { User, UserCredential } from "firebase/auth";
import { createContext } from "react";

export interface AuthState {
  user: User | null;
  // True only until the saved login has been read.
  loading: boolean;
  createUser: (email: string, password: string) => Promise<UserCredential>;
  signIn: (email: string, password: string) => Promise<UserCredential>;
  logOut: () => Promise<void>;
  // Updating a profile changes the same user object, so React has to be told.
  refreshUser: () => void;
}

export const AuthContext = createContext<AuthState | null>(null);
