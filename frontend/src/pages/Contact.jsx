
import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  return (
    <div className='px-4 sm:px-10 md:px-20 py-10'>

      {/* Heading */}
      <div className='text-center text-2xl sm:text-3xl text-gray-600'>
        <p>
          CONTACT <span className='text-gray-800 font-semibold'>US</span>
        </p>
      </div>

      {/* Contact Section */}
      <div className='my-12 flex flex-col md:flex-row items-center gap-10'>

        {/* Image */}
        <div className='w-full md:w-1/2'>
          <img
            src={assets.contact_image}
            alt='Contact us'
            className='w-full h-[300px] sm:h-[400px] object-cover rounded-2xl shadow-lg'
          />
        </div>

        {/* Contact Information */}
        <div className='w-full md:w-1/2 flex flex-col gap-6 text-sm text-gray-600'>

          <div>
            <h2 className='text-xl font-semibold text-gray-800 mb-4'>
              Our Office
            </h2>

            <p className='leading-7'>
              54709 Willms Station <br />
              Suite 350, Washington, USA
            </p>
          </div>

          <div>
            <p className='leading-7'>
              Tel: (415) 555-0132 <br />
              Email: prescripto@gmail.com
            </p>
          </div>

          <div>
            <h2 className='text-xl font-semibold text-gray-800 mb-3'>
              Careers at Prescripto
            </h2>

            <p className='leading-7 mb-4'>
              Learn more about our teams and job opportunities.
              We are always looking for talented people to join us.
            </p>

            <button className='border border-gray-800 px-8 py-3 rounded-md text-gray-800 hover:bg-gray-800 hover:text-white transition-all duration-300'>
              Explore Jobs
            </button>
          </div>

        </div>
      </div>

      {/* Contact Support */}
      <div className='bg-blue-50 rounded-2xl p-8 sm:p-10 text-center'>
        <h2 className='text-xl sm:text-2xl font-semibold text-gray-800 mb-3'>
          Need Help?
        </h2>

        <p className='text-sm text-gray-600 leading-6'>
          Have questions about booking an appointment?
          Our support team is here to help you.
        </p>

        <a
          href='mailto:prescripto@gmail.com'
          className='inline-block mt-5 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300'
        >
          Contact Support
        </a>
      </div>

    </div>
  )
}

export default Contact
