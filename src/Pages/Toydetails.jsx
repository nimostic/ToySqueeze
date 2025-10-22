import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Floading from "../Components/Floading";
import { toast } from "react-toastify";

const ToyDetails = () => {
  const { id } = useParams();
  const toys = useLoaderData();
  const [toyInfo, setToyInfo] = useState(null);

  useEffect(() => {
    if (toys && id) {
      const details = toys.find((toy) => toy.toyId.toString() === id);
      setToyInfo(details);
    }
  }, [toys, id]);

  if (!toyInfo) return <Floading />;

  return (
    <div className="w-full min-h-screen p-4 md:p-10 flex justify-center">
      <div className="w-full max-w-6xl bg-white shadow-lg rounded-lg flex flex-col md:flex-row gap-6">
        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center items-center p-4">
          <img
            src={toyInfo.pictureURL}
            alt={toyInfo.name}
            className="rounded-lg object-cover w-full h-80 md:h-[28rem]"
          />
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 flex flex-col justify-center gap-4 p-4">
          <h2 className="text-2xl md:text-3xl font-bold">{toyInfo.toyName}</h2>
          <p className="text-gray-600">{toyInfo.description}</p>
          <p className="text-lg font-semibold">Price: ${toyInfo.price}</p>
          <p className="text-gray-700">Rating: {toyInfo.rating} ⭐</p>
          <p className="text-gray-700">
            Available Quantity: {toyInfo.availableQuantity}
          </p>
          <div>
            <fieldset className="fieldset">
              <label className="label ">Name</label>
              <input type="name" className="input w-full" placeholder="Name" />
              <label className="label">Email</label>
              <input type="email" className="input w-full" placeholder="Email" />
              <button onClick={() =>toast("Thanks for Submission...")} className="btn bg-[#4F39F7] mt-4 text-white">Try Now</button>
            </fieldset>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;
