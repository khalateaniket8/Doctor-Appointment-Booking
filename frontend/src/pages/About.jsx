
import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='px-4 sm:px-10 md:px-20 py-10'>

      {/* Heading */}
      <div className='text-center text-2xl sm:text-3xl pt-5 text-gray-600'>
        <p>ABOUT <span className='text-gray-800 font-semibold'>US</span></p>
      </div>

      {/* About Section */}
      <div className='my-12 flex flex-col md:flex-row items-center gap-10'>

        {/* Image */}
        <div className='w-full md:w-1/2'>
          <img
            src={assets.about_image}
            alt='About our healthcare service'
            className='w-full h-[300px] sm:h-[400px] object-fit rounded-2xl shadow-lg'
          />
        </div>

        {/* Content */}
        <div className='w-full md:w-1/2 flex flex-col gap-5 text-gray-600 text-sm leading-7'>

          <p>
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. We understand
            the challenges individuals face when scheduling doctor
            appointments and managing their health records.
          </p>

          <p>
            Our platform is designed to make healthcare accessible,
            simple, and convenient. With an easy-to-use interface,
            you can find experienced doctors, explore specialities,
            and book appointments according to your schedule.
          </p>

          <div>
            <h2 className='text-gray-800 text-lg font-semibold mb-2'>
              Our Vision
            </h2>
            <p>
              To create a healthcare platform where everyone can
              access quality medical services easily and connect
              with the right healthcare professionals.
            </p>
          </div>

        </div>
      </div>

      {/* Why Choose Us */}
      <div className='py-8'>
        <p className='text-xl font-semibold text-gray-700 mb-8'>
          WHY <span className='text-gray-900'>CHOOSE US</span>
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

          <div className='border rounded-xl p-8 hover:bg-blue-500 hover:text-white transition-all duration-300'>
            <h3 className='font-semibold text-lg mb-3'>Efficiency</h3>
            <p className='text-sm leading-6'>
              Book doctor appointments quickly with a simple and
              user-friendly process.
            </p>
          </div>

          <div className='border rounded-xl p-8 hover:bg-blue-500 hover:text-white transition-all duration-300'>
            <h3 className='font-semibold text-lg mb-3'>Convenience</h3>
            <p className='text-sm leading-6'>
              Find doctors and choose appointment slots that fit
              your daily schedule.
            </p>
          </div>

          <div className='border rounded-xl p-8 hover:bg-blue-500 hover:text-white transition-all duration-300'>
            <h3 className='font-semibold text-lg mb-3'>Personalization</h3>
            <p className='text-sm leading-6'>
              Explore different medical specialities and find
              suitable healthcare professionals.
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default About
