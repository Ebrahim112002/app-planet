import React from 'react';
import { Link } from 'react-router';

const Login = () => {
     return (
    <div className="py-30  flex items-center justify-center bg-gradient-to-b from-purple-600 to-white w-[90%] mx-auto my-6 rounded-2xl">
      <div className="bg-white p-8 rounded-xl shadow-md  max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Welcome Back</h2>
        <form className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition"
          >
            Log In
          </button>

          <p className="text-center text-gray-600 text-sm">
            Don't have an account?{' '}
            <a  className="text-purple-600 hover:underline font-medium">
            <Link to="/register">     Register
            </Link>
         
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;