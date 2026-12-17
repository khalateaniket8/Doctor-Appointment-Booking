
import React, { useState } from 'react'
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);
  const [token, setToken] = useState(true);

  const navigate = useNavigate();

  return (
    <div className='flex items-center justify-between p-3 mt-6 border-b border-b-gray-200 cursor-pointer m-5'>

      {/* Logo */}
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt='Logo'
        className='cursor-pointer'
      />

      {/* Navigation Links */}
      <ul className='md:flex items-start gap-5 text-lg font-bold cursor-pointer hidden'>

        <NavLink to='/'>
          <li>Home</li>
          <hr />
        </NavLink>

        <NavLink to='/doctors'>
          <li>All Doctors</li>
          <hr />
        </NavLink>

        <NavLink to='/about'>
          <li>About</li>
          <hr />
        </NavLink>

        <NavLink to='/contact'>
          <li>Contact</li>
          <hr />
        </NavLink>

      </ul>

      {/* Profile Section */}
      {
        token ?
          <div className='flex items-center gap-2 relative'>

            <img
              onClick={() => setShowMenu(!showMenu)}
              className='w-10 h-10 rounded-full object-cover cursor-pointer'
              src={assets.profile_pic}
              alt='Profile'
            />

            <img
              onClick={() => setShowMenu(!showMenu)}
              className='w-3 cursor-pointer'
              src={assets.dropdown_icon}
              alt='Dropdown'
            />

            {/* Dropdown Menu */}
            {showMenu && (
              <div className='absolute top-10 right-0 pt-4 text-base font-medium text-gray-600 z-50'>

                <div className='flex flex-col rounded-lg gap-3 p-4 bg-white shadow-lg border border-gray-100 min-w-48'>

                  <p
                    onClick={() => {
                      navigate('/myprofile')
                      setShowMenu(false)
                    }}
                    className='hover:text-blue-600 cursor-pointer'
                  >
                    My Profile
                  </p>

                  <p
                    onClick={() => {
                      navigate('/myapppointments')
                      setShowMenu(false)
                    }}
                    className='hover:text-blue-600 cursor-pointer'
                  >
                    My Appointments
                  </p>

                  <hr />

                  <p
                    onClick={() => {
                      setToken(false)
                      setShowMenu(false)
                      navigate('/login')
                    }}
                    className='hover:text-red-500 cursor-pointer'
                  >
                    Logout
                  </p>

                </div>
              </div>
            )}

          </div>
          :
          <button
            onClick={() => navigate('/login')}
            className='border bg-black text-white rounded-full p-2 cursor-pointer shadow-lg'
          >
            Create Account
          </button>
      }

    </div>
  )
}

export default Navbar
