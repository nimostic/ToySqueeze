import React, { useEffect } from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";
import Aos from "aos";
import "aos/dist/aos.css";
const Mainlayout = () => {
  useEffect(() => {
    Aos.init({
      duration: 600, 
      once: true,
      easing: "ease-in-sine", 
      offset: 200,
    });
  }, []);

  return (
    <div className="">
      <header className="w-11/12 mx-auto">
        <Navbar />
      </header>

      <main>
        <Outlet />
      </main>

      <footer data-aos="fade-up">
        <Footer />
      </footer>
    </div>
  );
};

export default Mainlayout;
