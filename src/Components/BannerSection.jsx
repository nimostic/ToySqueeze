// BannerSection.jsx
import React from "react";
import bannerPic from "../assets/banner.jpg";
import Categories from "./Categories";

const BannerSection = () => {
  return (
    <div className="mt-6 px-4 md:px-8 container mx-auto">
      <div className="grid grid-cols-12 gap-4">
        {/* Categories - Left side on desktop, top on mobile */}
        <div className="col-span-12 lg:col-span-3 order-2 lg:order-1">
          <h1 className="font-bold text-lg mb-2">Categories</h1>
          <Categories />
        </div>

        {/* Banner - Right side on desktop, top on mobile */}
        <div className="col-span-12 lg:col-span-9 order-1 lg:order-2">
          <img
            src={bannerPic}
            alt="Banner"
            className="w-full h-60 md:h-80 lg:h-120 object-cover rounded-lg shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
