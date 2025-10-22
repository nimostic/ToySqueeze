import React, { createContext, useState, useEffect } from "react";

export const ToyContext = createContext();

const AuthProvider = ({ children }) => {
  const [toys, setToys] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/toys.json")
      .then((res) => res.json())
      .then((data) => {
        setToys(data);
        setLoading(false);
      });
  }, []);

  const authData = {
        toys,
        loading,
  }

  return <ToyContext value={authData}>{children}</ToyContext>;
};

export default AuthProvider;
