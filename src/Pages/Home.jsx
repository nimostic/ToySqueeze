import React, { Suspense } from "react";
import FeaturedCategory from "../Components/FeaturedCategory";
import Slider from "../Components/Slider";
import PopularToys from "../Components/PopularToys";
import { useLoaderData } from "react-router";
import BannerSection from "../Components/BannerSection";
import HotProduct from "../Components/HotProduct";
import Loading from "../Components/Loading";
const Home = () => {
  const data = useLoaderData();

  return (
    <>
      <title>ToySqueeze</title>
      <BannerSection></BannerSection>
      <HotProduct></HotProduct>
      <Suspense fallback = {<Loading/>}>
        <FeaturedCategory></FeaturedCategory>
      </Suspense>
      <Slider></Slider>
      <Suspense  fallback = {<Loading/>}>
        <PopularToys data={data}></PopularToys>
      </Suspense>
    </>
  );
};

export default Home;
