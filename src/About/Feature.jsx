import React from 'react';
import { Helmet } from 'react-helmet-async';

const Feature = () => {
    return (
    <section className="bg-white py-20 px-6 lg:px-20">
       <Helmet>
                <title>App-planet || About</title>
             </Helmet>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Why Choose App Planet?</h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Discover powerful features that make browsing and downloading apps simple, fast, and delightful.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Feature 1 */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Smart App Discovery</h3>
            <p className="text-gray-600 mb-6">
              App Planet helps users find the right apps faster with intelligent search,
              trending filters, and curated recommendations based on your preferences.
            </p>
            <img
              src="https://i.ibb.co.com/YHc5Z37/image.png"
              alt="App discovery interface"
              className="rounded-xl shadow-md lg:h-96"
            />
          </div>

          {/* Feature 2 */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">One-Click Install & Sync</h3>
            <p className="text-gray-600 mb-6">
              Seamlessly install and sync your favorite apps across all your devices.
              App Planet ensures secure downloads and smooth updates without hassle.
            </p>
            <img
              src="https://i.ibb.co.com/kVfdJCdG/image.png"
              alt="App install and sync"
              className="rounded-xl shadow-md "
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;