import React from 'react'
import {assets} from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
    const navigate = useNavigate();
  return (
    <div className='flex flex-wrap justify-between rounded-2xl h-50 w-200 mx-auto border border-blue-400 bg-blue-500 mt-10'>
      <div className='m-8'>
        <h1 className='text-2xl font-bold text-white mb-5'>Book Appointment <br/> With 100+ Trusted Doctors</h1>

        <button onClick={() => {navigate('/login'); scrollTo(0,0)}} className='border p-2 pl-4 pr-4 rounded-full shadow-2xl cursor-pointer hover:bg-amber-300 hover:text-amber-50 bg-white text-black'>Create Account</button>
      </div>
      
       <div>
        <img className='h-50 w-45' src={assets.appointment_img} alt=''/>
       </div>
    </div>
  )
}

export default Banner
