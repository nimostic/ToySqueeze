import React, { use, useEffect } from "react";
import pic from "../assets/profileIcon.png";
import { ToyContext } from "../Provider.jsx/AuthProvider";
import { Link } from "react-router";
import Aos from "aos";
import "aos/dist/aos.css";

import oops from "../assets/oops.png";
import { toast } from "react-toastify";
import Loading from "../Components/Loading";

const MyProfile = () => {
  useEffect(() => {
    Aos.init({
      duration: 600,
      once: false,
      easing: "ease-in-sine",
      offset: 200,
    });
  }, []);

  const { user, updateUser, setUser, authLoading } = use(ToyContext);
  // console.log(authLoading);
  const handleUpdate = (e) => {
    e.preventDefault();
    const form = e.target;
    let name = form.name.value.trim();
    let photo = form.photoURL.value.trim();

    if (!name && !photo) {
      toast.error("Please enter at least one field to update!");
      return;
    }
    name = name || user.displayName;
    photo = photo || user.photoURL;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        // navigate("/");
        form.reset();
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        error;
        // console.log(error);
      });
  };

  return (
    <>
      <title>Profile</title>
      {authLoading ? (
        <Loading />
      ) : (
        <div
          data-aos="fade-zoom-in"
          className="min-h-screen text-gray-100 flex items-center justify-center p-4"
        >
          {user ? (
            <div className="rounded-xl bg-[#4F39F7] shadow-xl w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden">
              {/* Left Side - Profile Picture & Name */}
              <div className="w-full lg:w-1/3 flex flex-col items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/20">
                <img
                  src={user ? user.photoURL : pic}
                  alt="Profile"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-md"
                />
                <h2 className="text-xl sm:text-2xl font-semibold mt-4">
                  {user ? user.displayName : "Jon Doe"}
                </h2>
              </div>

              {/* Right Side - Details */}
              <div className="w-full lg:w-2/3 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <h3 className="col-span-1 sm:col-span-2 text-lg sm:text-xl font-semibold border-b border-white pb-2">
                  Bio & other details
                </h3>

                <div>
                  <p className="text-gray-200 text-sm">Email</p>
                  <p className="font-medium break-all">
                    {user ? user.email : "example@mail.com"}
                  </p>
                </div>

                <div>
                  <p className="text-gray-200 text-sm">PhotoURL</p>
                  <p className="font-medium break-all">
                    {user ? user.photoURL : "You didn't add Photo URL"}
                  </p>
                </div>

                <div>
                  <form onSubmit={handleUpdate} className="fieldset space-y-2">
                    <label className="label text-gray-200 text-sm">Name</label>
                    <input
                      type="text"
                      name="name"
                      className="input input-bordered w-full text-purple-700"
                      placeholder="Updated Name"
                    />
                    <label className="label text-gray-200 text-sm">
                      PhotoURL
                    </label>
                    <input
                      type="text"
                      name="photoURL"
                      className="input input-bordered w-full text-purple-700"
                      placeholder="Please enter a photoURL"
                    />
                    <button className="btn bg-white text-[#4F39F7] hover:bg-gray-200 mt-3 w-full sm:w-auto">
                      Update
                    </button>
                  </form>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center">
              <img
                src={oops}
                alt=""
                className=' className="w-64 sm:w-80 md:w-96 lg:w-md mb-6'
              />
              <Link
                to="/auth/login"
                className="text-xl font-bold btn bg-[#4F39F7] text-white"
              >
                Please login to view details
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default MyProfile;
