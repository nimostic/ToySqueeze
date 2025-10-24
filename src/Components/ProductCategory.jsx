import React, { use, useEffect, useState } from "react";
import { ToyContext } from "../Provider.jsx/AuthProvider";
import { Link, useParams } from "react-router";
import Loading from "./Loading";

const ProductCategory = () => {
  const { toys ,dataLoading} = use(ToyContext);
  const { id } = useParams();
  const [filteredToys, setFilteredToys] = useState([]);

  useEffect(() => {
    if (toys && toys.length > 0) {
      const products = toys.filter(
        (singleProduct) => singleProduct.categoryId == id
      );
      setFilteredToys(products);
    }
  }, [toys, id]);

  if (dataLoading) {
    return (
      <div className="min-h-[calc(100vh-160px)] flex justify-center items-center">
        <Loading />
      </div>
    );
  }

  if (!dataLoading && filteredToys.length === 0) {
    return (
      <div className="min-h-[calc(100vh-160px)] flex justify-center items-center">
        <p className="text-gray-600 text-lg">No toys found in this category.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 min-h-[calc(100vh-160px)] p-4">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 text-center">
            Showing all <span className="text-purple-600">{filteredToys.length}</span> results
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            {filteredToys.map((single) => (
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

                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center justify-center">
                    <span>{single.rating}</span>⭐
                  </h3>

                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Available: {single.availableQuantity} pcs
                  </h3>

                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Price: ${single.price}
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
  );
};

export default ProductCategory;
