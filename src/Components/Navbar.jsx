import React, { use } from "react";
import { Link, Links, NavLink } from "react-router";
import profilePic from "../assets/profileIcon.png";
import { ToyContext } from "../Provider.jsx/AuthProvider";
import { toast } from "react-toastify";

const Navbar = () => {
  const { user, logout } = use(ToyContext);
  // console.log(user);
  const handleLogout = () => {
    logout()
      .then(() => {
        // Sign-out successful.
        toast("LogOut successful.");
      })
      .catch((error) => {
        // console.log(error);
      });
  };

  const navbarLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-semibold"
              : "text-black hover:text-blue-500"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/auth/profile"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-semibold"
              : "text-black hover:text-blue-500"
          }
        >
          My Profile
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/about-us"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-semibold"
              : "text-black hover:text-blue-500"
          }
        >
          About Us
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/all-products/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-semibold"
              : "text-black hover:text-blue-500"
          }
        >
          All Products
        </NavLink>
      </li>
    </>
  );

  return (
    <div className=" navbar px-4 md:px-8 bg-[#4F39F7]/10 rounded-2xl">
      {/* Navbar Start */}
      <div className="navbar-start flex items-center gap-2">
        {/* Hamburger Icon - Mobile Only */}
        <div className="dropdown lg:hidden">
          <div tabIndex={0} className="btn btn-ghost p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow z-1"
          >
            {navbarLinks}
          </ul>
        </div>

        {/* Title */}
        <Link
          to="/"
          className="text-xl md:text-2xl font-bold bg-linear-to-r from-purple-500 via-pink-500 to-purple-300 bg-clip-text text-transparent"
        >
          ToySqueeze
        </Link>
      </div>

      {/* Navbar Center - Desktop Links */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 flex gap-4">{navbarLinks}</ul>
      </div>

      {/* Navbar End - Profile / Login */}
      <div className="navbar-end flex items-center gap-3">
        <Link to="/auth/profile">
          <img
            title={user ? user.displayName : "no user"}
            className="w-10 h-10 rounded-full object-cover border border-gray-300"
            // src={`${user ? user.photoURL : profilePic}`}
            src={user?.photoURL || profilePic}
            alt="User"
          />
        </Link>
        {user ? (
          <button
            onClick={handleLogout}
            className="btn bg-[#4F39F7] text-white rounded-2xl"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="btn bg-[#4F39F7] text-white rounded-2xl"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
