import React from "react";
import FeaturedCategory from "../Components/FeaturedCategory";
import Slider from "../Components/Slider";
import PopularToys from "../Components/PopularToys";
import { useLoaderData } from "react-router";
import BannerSection from "../Components/BannerSection";
import HotProduct from "../Components/HotProduct";
const Home = () => {
  const data = useLoaderData();

  return (
    <>
      <title>ToySqueeze</title>
      <BannerSection></BannerSection>
      <HotProduct></HotProduct>
      <section>
        <FeaturedCategory></FeaturedCategory>
      </section>
      <Slider></Slider>
      <section>
        <PopularToys data={data}></PopularToys>
      </section>
    </>
  );
};

export default Home;
