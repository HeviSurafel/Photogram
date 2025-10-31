import { auth } from "@/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
interface IUserAuthProviderProp {
  children: React.ReactNode;
}
type useAuthContextData = {
  user: User | null;
  login: typeof login;
  signup: typeof signup;
  logout: typeof logout;
  googleSignIn: typeof googleSignIn;
};

const login = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const signup = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const logout = () => {
  return signOut(auth);
};

const googleSignIn = () => {
  const googleProvider = new GoogleAuthProvider();
  return signInWithPopup(auth, googleProvider);
};

export const useAuthContext = createContext<useAuthContextData>({
  user: null,
  login,
  signup,
  logout,
  googleSignIn,
});
export const UseAuthProvider: React.FunctionComponent<
  IUserAuthProviderProp
> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        console.log("User logged in: ", currentUser);
        setUser(currentUser);
      } 
      return ()=> unsubscribe();
    });
  });
  const value: useAuthContextData = {
    user: user,
    login,
    signup,
    logout,
    googleSignIn,
  };
  return (
    <useAuthContext.Provider value={value}>{children}</useAuthContext.Provider>
  );
};
export const useUserAuth = () => {
    return useContext(useAuthContext);
}