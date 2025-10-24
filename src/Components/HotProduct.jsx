import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";

const HotProduct = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/pupularToys.json")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto pt-10 px-4">
      <div className="flex items-center gap-6 mb-6 justify-center">
        <div className="bg-[#4F39F7] text-white py-3 px-5 rounded-full shadow-lg">
          <h1 className="text-lg md:text-xl font-bold">🔥 Hot Products</h1>
        </div>
      </div>

      <Marquee pauseOnHover={true} speed={60} gradient={false}>
        {data.map((single) => (
          <div
            key={single.toyId}
            className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-md p-4 m-2 hover:shadow-xl transition-shadow duration-300 min-w-[150px]"
          >
            <div className="w-28 h-28 flex items-center justify-center mb-3 bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={single.pictureURL}
                alt={single.toyName}
                className="object-contain h-full"
              />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-gray-800 text-center">
              {single.toyName}
            </h3>
            <p className="text-xs text-gray-500 mt-1">${single.price}</p>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default HotProduct;
