import React, { use } from "react";
import { ToyContext } from "../Provider.jsx/AuthProvider";
import Loading from "./Loading";

const FeaturedCategory = () => {
  // const topThree = data?.slice(0, 3) || [];
  const { toys, dataLoading } = use(ToyContext);
  const topThree = toys?.slice(0, 3) || [];
  // console.log(topThree);
  if (dataLoading) {
    return <Loading />;
  }
  return (
    <section className="py-10 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
          Featured Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topThree.map((single) => (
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
                  {single.Category}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {single.description}
                </p>
                <a
                  href={`/category/${single.categoryId}`}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors underline underline-offset-4"
                >
                  SHOP NOW →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategory;
