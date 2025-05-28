import React, {use} from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';
import ThemeToggle from './ThemeToggle';


const Header = () => {
    const {user, logOutUser} = use(AuthContext);
    // console.log(user);

      const handleLogout = () => {
   logOutUser()
      .then(() => console.log('User signed out'))
      .catch((error) => console.error('Sign out error', error));
  };

   const links = <>
          <li><NavLink to="/" className={({ isActive }) => (isActive ? "text-[#0EA106] font-bold m-2" : "m-2")}>Home</NavLink></li>
          {user && <>
          <li><NavLink className={({ isActive }) => (isActive ? "text-[#0EA106] font-bold m-2" : "m-2")} to="/addtask">Add Task</NavLink></li>
          <li><NavLink to="/mytask" className={({ isActive }) => (isActive ? "text-[#0EA106] font-bold m-2" : "m-2")}>My Tasks</NavLink></li>
          </>}
          <li><NavLink to="/alltask" className={({ isActive }) => (isActive ? "text-[#0EA106] font-bold m-2" : "m-2")}>Browse Tasks</NavLink></li>
          <li><NavLink to="/contact"className={({ isActive }) => (isActive ? "text-[#0EA106] font-bold m-2" : "m-2")}>Contact</NavLink></li>
</>
    
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm px-12">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                          {
                            links
                          }
                    </ul>
                    </div>
                 
                    <NavLink to="/"><a className="btn btn-ghost text-xl">RemoteWork</a></NavLink>
                </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                          {links}
                        </ul>
                        </div>

                   <div className="navbar-end space-x-2">
                
                        <ThemeToggle></ThemeToggle>
                      {user ? (
                        <> <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                  <div className="w-10 rounded-full">
                                    <img src={user.photoURL}/>
                                  </div>
                                </div>
                                <ul
                                  tabIndex={0}
                                  className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                  <li>
                                    <a className="justify-between">
                                    {user.displayName}
                                    </a>
                                  </li>
                                       <li>
                                    <a className="justify-between">
                                    {user.email}
                                    </a>
                                  </li>
                                  <li><a>Settings</a></li>
                                  <li> <a href='/login' className="" onClick={handleLogout} >Logout</a></li>
                                </ul>
                              </div>
                       
                        </>
                      ) : (
                        <>
                          <NavLink className="btn" to="/login">Login</NavLink>
                          <NavLink className="btn btn-success text-white" to="/register">Register</NavLink>
                        </>
                      )}
                    </div>
                </div>
        </div>
    );
};

export default Header;