import React from 'react'
import {assets} from '../assets/assets'

const Header = () => {
  return (
    <div className='flex flex-wrap p-8 items-center justify-between bg-blue-600 border border-blue-100 rounded-2xl w-[70%] h-[500px] mx-auto'>

      <div>

        <div className='text-4xl font-bold text-white mb-3'>
            <h1>Book Appointment <br/> With Trusted Doctors</h1>
        </div>

        <div className='flex items-start gap-3 text-white text-sm mb-5'>
        <img className='h-10' src={assets.group_profiles} alt=""/>
        <p>Simply browse through our extensive list of trusted doctors. <br/> Schedule your appointment hassle-free</p>
        </div>
         
         <div className='border border-gray-300 bg-white rounded-full p-2 w-[50%]'>
          <a href='#speciality' className='flex items-start gap-4 text-lg ml-5 font-medium'>
            Book Appointment <img className='mt-2 gap-3 font-bold ' src={assets.arrow_icon} alt=''/>
          </a>
         </div>

      </div>
      <div>
        <img className='h-100 w-110' src={assets.header_img} alt=""/>
      </div>
    </div>
  )
}

export default Header
