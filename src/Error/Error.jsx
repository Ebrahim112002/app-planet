import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='flex flex-col gap-8 justify-center items-center my-10 w-[90%]  mx-auto' >
            <Helmet>
                <title> || Error</title>
            </Helmet>
           <img src="https://i.ibb.co/dRXt7Mz/27769371-47.jpg" alt="" className='lg:size-1/2 rounded-4xl shadow-2xl'/>
           <Link to="/">
           <button className='btn btn-lg bg-purple-600 text-white rounded-2xl'>Go to Home page</button>
           </Link>
 
        </div>
    );
};

export default Error;