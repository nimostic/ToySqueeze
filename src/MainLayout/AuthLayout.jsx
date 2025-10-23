import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="w-11/12 mx-auto">
        <Navbar />
      </header>
      <main className="grow flex justify-center items-center my-4">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default AuthLayout;
