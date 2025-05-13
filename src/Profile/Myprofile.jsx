import React, { useState, useContext } from 'react';
import { AuthContext } from '../Provider/Authprovider';
import { useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Myprofile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedInfo = {
      displayName: name.trim() !== '' ? name : user.displayName,
      photoURL: photoURL.trim() !== '' ? photoURL : user.photoURL,
    };

    updateUser(updatedInfo)
      .then(() => {
        setUser({ ...user, ...updatedInfo });
        setMessage('Profile updated successfully!');
        setName('');
        setPhotoURL('');
      })
      .catch((error) => {
        console.error(error);
        setMessage('Failed to update profile.');
      });
  };

  return (
    <div className='my-10 py-10 px-4'>
         <Helmet>
                <title>App-planet || Profile</title>
             </Helmet>
      {user ? (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row md:items-start md:gap-10 gap-6">
          {/* Left: User Info */}
          <div className="flex flex-col items-center md:items-start md:w-1/2 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-6">
            <img
              className="w-24 h-24 rounded-full border-2 border-blue-500 object-cover"
              src={user.photoURL}
              alt="User Avatar"
            />
            <h2 className="text-xl font-semibold mt-4">{user.displayName}</h2>
            <p className="text-gray-500 text-center md:text-left">{user.email}</p>
          </div>

          {/* Right: Update Form */}
          <div className="md:w-1/2 w-full">
            <h3 className="text-lg font-semibold mb-4 text-center md:text-left">Update Profile</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">New Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter new name (optional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">New Photo URL</label>
                <input
                  type="text"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="Enter new photo URL (optional)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-lg transition"
              >
                Update Profile
              </button>

              {message && (
                <p className="text-center text-green-600 font-medium">{message}</p>
              )}
            </form>
          </div>
        </div>
      ) : (
        <div className="text-center flex flex-col justify-center items-center text-red-500 mt-10 text-2xl font-bold gap-5">
          <img src="https://i.ibb.co/1tbfyCbC/image.png" alt="" className="rounded-2xl max-w-xs w-full" />
          <p>Please login first</p>
          <button
            onClick={() => navigate('/login')}
            className="btn btn-lg bg-purple-800 text-white mt-6"
          >
            Login/Register
          </button>
        </div>
      )}
    </div>
  );
};

export default Myprofile;
