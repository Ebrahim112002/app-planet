import React, { useState } from 'react';
import { AuthContext } from '../Provider/Authprovider';
import { useLocation, useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';

const Register = () => {
  const {createUser, setUser, updateUser} = React.useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  
  const [errors, setErrors] = useState({
    name: '',
    photo: '',
    email: '',
    password: ''
  });

  const validatePassword = (password) => {
    const errors = [];
    if (password.length < 6) {
      errors.push("Password must be at least 6 characters long");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("Password must contain at least one lowercase letter");
    }
    return errors.join(". ");
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    
    // Reset errors
    setErrors({
      name: '',
      photo: '',
      email: '',
      password: ''
    });
    
    // Validate inputs
    let isValid = true;
    const newErrors = {...errors};
    
    if (!name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }
    
    if (!photo.trim()) {
      newErrors.photo = 'Photo URL is required';
      isValid = false;
    } else if (!/^https?:\/\/.+\..+/.test(photo)) {
      newErrors.photo = 'Please enter a valid URL';
      isValid = false;
    }
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      isValid = false;
    }
    
    const passwordError = validatePassword(password);
    if (passwordError) {
      newErrors.password = passwordError;
      isValid = false;
    }
    
    if (!isValid) {
      setErrors(newErrors);
      return;
    }
    
    console.log(name, photo, email, password);
    createUser(email, password)
      .then(result => {
        const user = result.user;
        updateUser({displayName: name, photoURL: photo}).then(() => {
          setUser({...user, displayName: name, photoURL: photo});
          navigate(`${location.state ? location.state : "/"}`);
        }).catch((error) => {
          console.log(error);
          setUser(user);
        });
      })
      .catch((error) => {
        const errorMessage = error.message;
        setErrors(prev => ({...prev, form: errorMessage}));
      });
  };

  return (
    <div className="my-10 w-[90%] mx-auto rounded-2xl flex items-center justify-center bg-gradient-to-b from-purple-600 to-white px-4 py-12">
      <Helmet>
        <title>App-planet || Register</title>
      </Helmet>
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create Your Account</h2>
        {errors.form && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 rounded-lg">
            {errors.form}
          </div>
        )}
        <form onSubmit={handleRegister} className="space-y-3">
          {/* Full Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Full Name</label>
            <input
              name='name'
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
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
            {errors.photo && <p className="text-red-500 text-sm mt-1">{errors.photo}</p>}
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
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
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
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition mt-4"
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