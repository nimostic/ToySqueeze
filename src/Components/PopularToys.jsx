import React from "react";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { Link } from "react-router";
const PopularToys = ({ data }) => {
  // console.log(data);
  return (
    <section className="py-10 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
          Popular Toys
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((single) => (
            <div
              key={single.toyId}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Image Section */}
              <div className="relative w-full h-60 bg-gray-100 flex justify-center items-center">
                <img
                  src={single.pictureURL}
                  alt={single.toyName}
                  className="h-48 rounded-md object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content Section */}
              <div className="p-6 text-center">
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  {single.toyName}
                </h3>

                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 flex items-center justify-center">
                  <span> {single.rating} </span>
                  ⭐
                </h3>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                   Available : {single.availableQuantity} pc
                  </h3>
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                  Price: $<span>{single.price}</span>
                </h3>

                <Link
                  to={`/toy-details/${single.toyId}`}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors underline underline-offset-4"
                >
                  View More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularToys;
