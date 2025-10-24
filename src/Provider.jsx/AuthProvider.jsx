import React, { createContext, useState, useEffect } from "react";
import app from "../Firebase/firebase.config.js";
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
export const ToyContext = createContext();

const AuthProvider = ({ children }) => {
  const [toys, setToys] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const auth = getAuth(app);
  // console.log(user);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    fetch("/toys.json")
      .then((res) => res.json())
      .then((data) => {
        setToys(data);
        setDataLoading(false);
      });
  }, []);

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    return signOut(auth);
  };

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData);
  };

  const updatePassword = (email) =>{
    return sendPasswordResetEmail(auth,email)
  }
  const googleProvider = new GoogleAuthProvider();

  const googleSignup = () => {
    return signInWithPopup(auth, googleProvider);
  };
  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => {
      unsubcribe();
    };
  }, []);

  const authData = {
    toys,
    // loading,
    dataLoading,
    authLoading,
    createUser,
    setUser,
    signIn,
    user,
    logout,
    updateUser,
    googleSignup,
    updatePassword,
  };

  return <ToyContext value={authData}>{children}</ToyContext>;
};

export default AuthProvider;
