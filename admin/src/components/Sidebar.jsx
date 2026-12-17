import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'

const Sidebar = () => {
    const {adminToken} = useContext(AdminContext);
  return (
    <div className='w-64 min-h-screen border-r border-gray-300 shrink-0'>
        {
      adminToken && <ul>
       <NavLink to={'/admin-dashboard'} className='flex mb-3 gap-3 p-3'>
        <img src={assets.home_icon}/>
        <p className='font-bold text-lg'>Dashboard</p>
       </NavLink>

       <NavLink to={'/all-appointments'} className='flex mb-3 gap-3 p-3'>
        <img src={assets.appointment_icon}/>
        <p className='font-bold text-lg'>Appointments</p>
       </NavLink>

       <NavLink to={'/add-doctor'} className='flex mb-3 gap-3 p-3'>
        <img src={assets.add_icon}/>
        <p className='font-bold text-lg'>Add Doctors</p>
       </NavLink>

       <NavLink to={'/doctor-list'} className='flex mb-3 gap-3 p-3'>
        <img src={assets.people_icon}/>
        <p className='font-bold text-lg'>Doctors List</p>
       </NavLink>

      </ul>
}
    </div>
  )
}

export default Sidebar
