import React, { use } from 'react';
import { AuthContext } from '../Provider/Authprovider';
import { useLocation, useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Register = () => {

const {createUser,setUser,updateUser} = use(AuthContext);
const location = useLocation();
const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log(name,photo,email,password);
    createUser(email,password)
    .then(result=>{
      const user = result.user;
      updateUser({displayName:name , photoURL : photo}).then(()=>{
        
        setUser({...user,displayName:name , photoURL : photo});
         navigate(`${location.state? location.state : "/"}`)
      }).catch((error) => {
  console.log(error)
 setUser(user);
});
      
      // console.log(user);
    })
    .catch((error) => {
    // const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
  });
  }
  return (
    <div className="my-10 w-[90%] mx-auto rounded-2xl  flex items-center justify-center bg-gradient-to-b from-purple-600 to-white px-4 py-12">
       <Helmet>
                <title>App-planet || Register</title>
             </Helmet>
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create Your Account</h2>
        <form onSubmit={handleRegister} className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Full Name</label>
            <input
              name='name'
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Photo URL */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Photo URL</label>
            <input
              name='photo'
              type="url"
              placeholder="https://your-photo-link.com/profile.jpg"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              name='email'
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              name='password'
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition"
          >
            Register
          </button>

          <p className="text-center text-gray-600 text-sm">
            Already have an account?{' '}
            <a href="/login" className="text-purple-600 hover:underline font-medium">
              Log In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
