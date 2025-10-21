import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import BannerSection from "../Components/BannerSection";

const Mainlayout = () => {
  return (
    <div>
      <header className="w-11/12 mx-auto">
        <Navbar></Navbar>
        <BannerSection></BannerSection>
      </header>

      <main>
        <Outlet></Outlet>
      </main>

      <footer></footer>
    </div>
  );
};

export default Mainlayout;
