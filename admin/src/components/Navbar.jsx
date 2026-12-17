import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { AdminContext } from '../context/AdminContext'

const Navbar = () => {
   const {adminToken, setAdminToken} = useContext(AdminContext);
  
   const Logout = () => {
    adminToken && setAdminToken('')
    adminToken && localStorage.removeItem(adminToken)
   }
  return (
    <div className='flex items-center justify-between m-6'>
      <div className='flex flex-cols gap-4'>
       <img src={assets.admin_logo} alt=''/>
       <p className='mt-3 border px-4 py-1 bg-gray-200 cursor-pointer rounded-full'>{adminToken? 'Admin' : 'Doctor'}</p>
      </div>
      <button onClick={Logout} className='border px-4 py-2 mr-5 rounded-2xl cursor-pointer bg-blue-500 font-bold shadow-2xl hover:bg-amber-500'>Logout</button>
    </div>
  )
}

export default Navbar
