import React from "react";
import pic from "../assets/profile.jpg";

const MyProfile = () => {
  return (
    <div className="min-h-screen text-gray-100 flex items-center justify-center p-4">
      <div className="rounded-xl bg-[#4F39F7] shadow-xl w-full max-w-5xl flex flex-col lg:flex-row overflow-hidden">

        {/* Left Side - Profile Picture & Name */}
        <div className="w-full lg:w-1/3 flex flex-col items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/20">
          <img
            src={pic}
            alt="Profile"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-md"
          />
          <h2 className="text-xl sm:text-2xl font-semibold mt-4">Jone Doe</h2>
        </div>

        {/* Right Side - Details */}
        <div className="w-full lg:w-2/3 p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          <h3 className="col-span-1 sm:col-span-2 text-lg sm:text-xl font-semibold border-b border-white pb-2">
            Bio & other details
          </h3>

          <div>
            <p className="text-gray-200 text-sm">Email</p>
            <p className="font-medium break-all">jonedoe@gmail.com</p>
          </div>

          <div>
            <p className="text-gray-200 text-sm">PhotoURL</p>
            <p className="font-medium break-all">
              https://i.ibb.co.com/TxKShThJ/Play-Kitchen-Set.jpg
            </p>
          </div>

          <div>
            <p className="text-gray-200 text-sm">Bio</p>

          </div>

          <div>
            <form className="fieldset space-y-2">
              <label className="label text-gray-200 text-sm">Name</label>
              <input
                type="text"
                className="input input-bordered w-full text-purple-700"
                placeholder="Updated Name"
              />
              <label className="label text-gray-200 text-sm">PhotoURL</label>
              <input
                type="text"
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
    </div>
  );
};

export default MyProfile;
