import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import Feature from './Feature';
import { Helmet } from 'react-helmet-async';

const AboutUs = () => {
    const [showMore, setShowMore] = useState(false);

    const navigate = useNavigate();

    const handleToggle = () => {
        setShowMore(!showMore);
    };

    return (
       
        <div className='w-[90%] mx-auto my-5'>
             <Helmet>
                <title>App-planet || About</title>
             </Helmet>
            <section className="bg-gradient-to-b from-purple-600 to-white flex flex-wrap lg:place-content-center rounded-xl shadow-lg">
                <div className="mx-auto w-screen max-w-screen-xl px-4 py-16 sm:px-6 sm:py-24 md:grid md:grid-cols-2 md:items-center md:gap-4 lg:px-8 lg:py-32">

                    <div className="max-w-prose text-left">
                        <h1 className="text-2xl font-bold text-gray-800 sm:text-4xl">
                            Empower Your Users,
                            <strong className="text-indigo-600 ">Boost Engagement </strong>
                            conversions
                        </h1>

                        <p className="mt-4 text-base text-gray-800 sm:text-lg/relaxed">
                            We're committed to creating intuitive, impactful applications that help users
                            get more done—faster and smarter. Discover how our solutions enhance user
                            experience and drive success.
                        </p>

                        {showMore && (
                            <p className="mt-4 text-base text-gray-800 sm:text-lg/relaxed">
                                Our App Store is designed for simplicity and speed, giving users a streamlined experience when exploring, previewing, and downloading apps. Whether you're browsing productivity tools or entertainment apps, we ensure quality, trust, and user satisfaction at every step.
                            </p>
                        )}

                        <div className="mt-4 flex gap-4 sm:mt-6">
                            <button className="inline-block border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 text-xl rounded-2xl cursor-pointer" onClick={() => {
                                navigate("/")
                            }}>
                                Get our apps now
                            </button>



                            <button
                                onClick={handleToggle}
                                className="inline-block rounded border border-gray-300 px-5 py-3 font-medium text-gray-800 shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900"
                            >
                                {showMore ? 'Show Less' : 'Learn More'}
                            </button>
                        </div>
                    </div>

                    <div className="w-full mt-10 md:mt-0">
                        <img
                            src="https://i.ibb.co.com/jvYnkvBM/image.png"
                            alt="About us illustration"
                            className="rounded-2xl w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </section>
            <div>
                <Feature></Feature>
            </div>
        </div>
        
    );
};

export default AboutUs;
