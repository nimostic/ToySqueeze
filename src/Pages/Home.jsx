import React from 'react';
import { useLoaderData } from 'react-router';
import FeaturedCategory from '../Components/FeaturedCategory';

const Home = () => {
    const data = useLoaderData()
    console.log(data);
    return (
        <FeaturedCategory data = {data} ></FeaturedCategory>
    );
};

export default Home;