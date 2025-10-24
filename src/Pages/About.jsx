import React from "react";
import pic from "../assets/about.jpg";
import { Link } from "react-router";

const About = () => {
  return (
    <>
    <title>About</title>
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Hero Section with Image */}
      <div className="relative w-full h-64 sm:h-96 rounded-lg overflow-hidden shadow-lg">
        <img
          src={pic}
          alt="About ToySqueeze"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-3xl sm:text-5xl text-white font-bold text-center">
            About ToySqueeze
          </h1>
        </div>
      </div>

      {/* About Text Section */}
      <div className="space-y-6 text-gray-700">
        <p className="text-xl sm:text-2xl font-semibold text-gray-800">
          Where Imagination Meets Fun!
        </p>
        <p>
          ToySqueeze is your one-stop destination for fun, educational, and
          safe toys for children of all ages. We believe in nurturing
          creativity, curiosity, and joy in every child through our carefully
          curated collection of toys.
        </p>
        <p>
          Our mission is simple — to bring smiles to kids’ faces while helping
          them learn and grow. Every toy we offer is handpicked to ensure
          safety, quality, and endless fun.
        </p>

        {/* Features / Why Choose Us */}
        <div className="grid sm:grid-cols-2 gap-8 mt-6">
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Educational Toys</h2>
            <p>Encourage learning through fun activities and play.</p>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Creative Kits</h2>
            <p>Arts, crafts, and building blocks to spark imagination.</p>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Outdoor & Active Toys</h2>
            <p>Fun activities to keep kids active and healthy.</p>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">Trending & Popular Toys</h2>
            <p>Stay updated with the latest favorite toys your kids will love.</p>
          </div>
        </div>

        <p className="mt-6 text-gray-800 font-medium">
          Ready to explore the world of fun? Browse our <Link to='/all-products/' className="text-[#4F39F7]">collections</Link> and find
          the perfect toy for your little one today!
        </p>
      </div>
    </div>
    </>
    
  );
};

export default About;
