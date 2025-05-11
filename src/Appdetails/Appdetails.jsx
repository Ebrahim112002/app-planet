import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';

const AppDetails = () => {
  const { id } = useParams(); // e.g., edu001
  const categorizedData = useLoaderData(); // JSON object: { "Education": [ {...}, ... ] }

  console.log("ID from URL:", id);
  console.log("Loaded Data:", categorizedData);

  let singleApp = null;

  // Loop through each category and find the app by ID
  for (const category in categorizedData) {
    const appsInCategory = categorizedData[category];
    const foundApp = appsInCategory.find(app => app.id === id);

    if (foundApp) {
      singleApp = foundApp;
      break;
    }
  }

  if (!singleApp) {
    return (
      <div className="p-6 text-center text-red-500 font-semibold">
        App not found!
      </div>
    );
  }

  const { thumbnail, name, description, features,rating,downloads,developer } = singleApp;

  return (
   <div className='my-10 w-[90%] mx-auto'>
    <div className="card lg:card-side bg-base-100 shadow-sm">
  <figure className='lg:w-[35%]'>
    <img
    className=''
      src={thumbnail}
      alt="Album" />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-4xl font-bold mb-3">{name}</h2>
   
       <p className='text-lg opacity-80'>{description}
        <span className='flex flex-col gap-6'>
          
          <ul className="list-disc  mt-4 text-gray-600">
            <h1 className='text-xl font-bold text-black opacity-90'>Key Features :</h1>
        {features.map((feature, idx) => (
          <li className='ml-10' key={idx}>{feature}</li>
        ))}
      </ul>

       <h1 className='text-xl font-medium'>rating : ⭐{rating}</h1>
       <h1 className='text-xl font-medium'> Developer: {developer}</h1>
      </span>
       </p>
   
    
    

   
    <div className="card-actions justify-between flex">
      <h1 className='text-md font-medium p-2 rounded-2xl '> {downloads} + <br /> Downloads</h1>
      <button className="btn btn-lg bg-blue-600 text-white">Downloads</button>
    </div>
  </div>
</div>
   </div>
  );
};

export default AppDetails;
