import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { ToyContext } from "../Provider.jsx/AuthProvider";
import Loading from "./Loading";
import { Link } from "react-router";

const Slider = () => {
  const { toys, dataLoading } = use(ToyContext);
  if (dataLoading) {
    return <Loading />;
  }
  // const randomToys = toys?.sort(() => 0.5 - Math.random()).slice(0, 10) || [];

  return (
    <section className="py-10 bg-linear-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
          Weekly Bestsellers
        </h2>

        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 40,
            stretch: 0,
            depth: 120,
            modifier: 1,
            slideShadows: true,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="w-full"
        >
          {toys.map((toy) => (
            <SwiperSlide
              key={toy.toyId}
              className="max-w-[280px] md:max-w-[320px] lg:max-w-[360px]"
            >
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col items-center text-center p-6">
                <div className="w-full h-52 flex justify-center items-center bg-gray-100 rounded-xl mb-4">
                  <img
                    src={toy.pictureURL}
                    alt={toy.toyName}
                    className="h-44 object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {toy.toyName}
                </h3>
                <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                  {toy.description}
                </p>
                 <Link
                  to={`/toy-details/${toy.toyId}`}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors underline underline-offset-4"
                >
                  View More →
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Slider;
