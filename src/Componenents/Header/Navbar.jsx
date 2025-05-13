import React, { use } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/Authprovider';

const Navbar = () => {
  
  const location = useLocation();
  const navigate = useNavigate();

  const getActive = (path) => {
    return location.pathname === path ?
      'bg-black text-lg text-white px-4 py-2 rounded'
      : 'text-black text-xl hover:bg-gray-200 px-4 py-2 rounded';
  }
  const links = (
    <>

      <NavLink to='/' className={getActive('/')}>Apps</NavLink>
      <NavLink to="/about" className={getActive('/about')}>About us</NavLink>
      <NavLink to='/profile' className={getActive('/profile')}>My Profile</NavLink>
    </>
  )
  const { user , logOut } = use(AuthContext);
  const handleLogout=()=>{
    console.log("user logout")
    logOut()
    .then(() => {
       alert(" Sign-out successful.")
}).catch((error) => {
  console.log(error)
});
  }

  return (
    <div className='w-[90%] mx-auto '>
      <div className="navbar bg-base-100 shadow-sm px-4 py-6 ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 gap-6 p-2 shadow">
              {links}
            </ul>
          </div>
          <div className='lg:flex items-center'>
            <img src="https://i.ibb.co.com/Y7rN2G15/rocket.png" alt="" className='size-14' />
            <div className='hidden lg:flex'>
              <a className="btn btn-ghost text-xl">App-Planet</a>
            </div>
          </div>

        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-6">
            {links}
          </ul>
        </div>

         <div className="navbar-end mt-4 lg:mt-0">
          {user ? (
            <div className="flex  items-center justify-center gap-4">
              {/* Profile Image */}
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-600">
                <img src={user.photoURL} alt="User" className="w-full h-full object-cover" />
              </div>

              <button
                className="btn btn-lg bg-[#955FAF] text-white rounded-xl text-lg"
                onClick={handleLogout}
              >
                Log-out
              </button>
            </div>
          ) : (
            <button
              className="btn btn-lg bg-[#955FAF] text-white rounded-xl text-lg"
              onClick={() => {
                navigate('/login');
              }}
            >
              Log-in
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;