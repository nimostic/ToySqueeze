import React from 'react';
import errorPic from "../assets/errorDog.png"
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
        <div className='min-h-screen flex flex-col justify-center items-center'>
            <img src={errorPic} alt="" className='className="w-64 sm:w-80 md:w-96 lg:w-md mb-6'/>
            <Link to='/' className='text-xl font-bold btn bg-[#4F39F7] text-white'>Go Back</Link>
        </div>
    );
};

export default ErrorPage;