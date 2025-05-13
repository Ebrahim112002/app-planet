import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/Authprovider';
import { FcGoogle } from "react-icons/fc";
import { Helmet } from 'react-helmet-async';
const Login = () => {
  const { signIn, createUserwithgoogle } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then(result => {
        const user = result.user;
        console.log(user);
        navigate(location.state || '/');
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  const handleGoogleLogin = () => {
    createUserwithgoogle()
      .then(result => {
        const user = result.user;
        console.log(user);
        navigate(location.state || '/');
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <div className="py-30 flex items-center justify-center bg-gradient-to-b from-purple-600 to-white w-[90%] mx-auto my-6 rounded-2xl">
       <Helmet>
                <title>App-planet || Login</title>
             </Helmet>
      <div className="bg-white p-8 rounded-xl shadow-md lg:w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Welcome Back</h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              name='email'
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              name='password'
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

          <button
            type="button"
            onClick={handleGoogleLogin}
            className=" flex items-center justify-center gap-5 w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition"
          >
            <FcGoogle size={35} /> Login With Google
          </button>

          <p className="text-center text-gray-600 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-600 hover:underline font-medium">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
