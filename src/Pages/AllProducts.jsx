import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link, useLoaderData } from "react-router";

const AllProducts = () => {
  const data = useLoaderData();
  //   console.log(data);
  return (
    <>
      <title>Products</title>
      <div className="min-h-screen flex flex-col">
        <header className="w-11/12 mx-auto">
          <Navbar />
        </header>
        <h1 className="text-sm sm:text-2xl font-semibold text-gray-800 mb-6 text-center mt-4">
          Showing all <span className="text-purple-600">{data.length}</span>{" "}
          results
        </h1>
        <main className="grow flex justify-center items-center my-4">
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
                    <span> {single.rating} </span>⭐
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
        </main>
        <footer>
          <Footer />
        </footer>
      </div>
    </>
  );
};

export default AllProducts;
