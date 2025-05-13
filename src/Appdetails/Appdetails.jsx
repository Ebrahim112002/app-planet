import React, { useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import swal from 'sweetalert';

const AppDetails = () => {
  const { id } = useParams();
  const categorizedData = useLoaderData();

  let singleApp = null;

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

  const { thumbnail, name, description, features, rating, downloads, developer } = singleApp;

  const [isInstalled, setIsInstalled] = useState(false);
  const [review, setReview] = useState('');
  const [submittedReview, setSubmittedReview] = useState(null);

  const handleToggleInstall = () => {
    setIsInstalled(prev => !prev);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (review.trim()) {
      setSubmittedReview(review);
      setReview('');
    }
  };

  return (
    <div className='my-10 w-[90%] mx-auto'>
      <div className="card lg:card-side bg-base-100 shadow-sm">
        <figure className='lg:w-[35%]'>
          <img src={thumbnail} alt="App Thumbnail" />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-4xl font-bold mb-3">{name}</h2>
          <p className='text-lg opacity-80'>
            {description}
            <span className='flex flex-col gap-6'>
              <ul className="list-disc mt-4 text-gray-600">
                <h1 className='text-xl font-bold text-black opacity-90'>Key Features:</h1>
                {features.map((feature, idx) => (
                  <li className='ml-10' key={idx}>{feature}</li>
                ))}
              </ul>
              <h1 className='text-xl font-medium'>Rating: ⭐ {rating}</h1>
              <h1 className='text-xl font-medium'>Developer: {developer}</h1>
            </span>
          </p>

          <div className="card-actions justify-between flex">
            <h1 className='text-md font-medium p-2 rounded-2xl'>{downloads}+<br />Downloads</h1>
            <button
              className={`btn btn-lg ${isInstalled ? 'bg-red-600' : 'bg-blue-600'} text-white`}
              onClick={()=>{
                handleToggleInstall();

                {
                isInstalled ?swal("the app has been uninstalled.", "!", "error"):swal("The app has been installed!", "Install succesfull!", "success") 
              }
              }
              }
            >
              
              {isInstalled ? 'Uninstall' : 'Install'}
            </button>
          </div>

          {/* Show review form only if installed */}
          {isInstalled && (
            <div className="mt-6">
              <h2 className="text-xl font-bold mb-2">Leave a Review</h2>
              <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                <textarea
                  className="textarea textarea-bordered w-full"
                  placeholder="Write your review here..."
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  required
                />
                <button type="submit" className="btn bg-purple-600 text-white w-fit">Submit Review</button>
              </form>
            </div>
          )}

          {/* Always show submitted review if available */}
          {submittedReview && (
            <div className="mt-6 p-4 border rounded bg-gray-50">
              <h3 className="text-lg font-semibold mb-1">Your Review:</h3>
              <p>{submittedReview}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
