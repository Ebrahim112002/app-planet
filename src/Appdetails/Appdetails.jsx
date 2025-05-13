import React, { useState, useContext } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import swal from 'sweetalert';
import { AuthContext } from '../Provider/Authprovider';

const AppDetails = () => {
  const { user } = useContext(AuthContext);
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
    return <div className="p-6 text-center text-red-500 font-semibold">App not found!</div>;
  }

  const { thumbnail, name, description, features, rating, downloads, developer } = singleApp;

  const [isInstalled, setIsInstalled] = useState(false);
  const [review, setReview] = useState('');
  const [submittedReview, setSubmittedReview] = useState(null);

  const handleToggleInstall = () => {
    const nextState = !isInstalled;
    setIsInstalled(nextState);
    swal(
      nextState ? "Installed!" : "Uninstalled!",
      nextState ? "The app has been installed." : "The app has been uninstalled.",
      nextState ? "success" : "info"
    );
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
              onClick={handleToggleInstall}
            >
              {isInstalled ? 'Uninstall' : 'Install'}
            </button>
          </div>
          {/* ✅ Show submitted review if available */}
      {submittedReview && (
        <div className="mt-6 p-4 border rounded w-full bg-gray-50 max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-2">
            <img
              src={user?.photoURL}
              alt="User"
              className="w-12 h-12 rounded-full border-2 border-purple-500"
            />
            <h3 className="text-lg font-semibold">{user?.displayName}</h3>
          </div>
          <p className="text-gray-700">{submittedReview}</p>
        </div>
      )}
        </div>
        
      </div>

      {/* ✅ Show review form only when app is installed */}
      {isInstalled && (
        <div className="mt-6 bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-4">Leave a Review</h2>
          <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="Write your review here..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              required
            />
            <button type="submit" className="btn bg-purple-600 text-white w-fit self-end">
              Submit Review
            </button>
          </form>
        </div>
      )}

      
    </div>
  );
};

export default AppDetails;
