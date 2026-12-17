
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { doctors } from '../assets/assets'

const RelatedDoctors = ({ speciality, docId }) => {

  const navigate = useNavigate()

  const relatedDoctors = doctors.filter(
    (doc) =>
      doc.speciality === speciality &&
      doc._id !== docId
  )

  return (
    <div className='flex flex-col items-center gap-3 my-16 px-4 sm:px-0 mx-auto'>

      {/* Heading */}

      <h1 className='text-3xl font-semibold text-gray-800 tracking-tight'>
        Related <span className='text-blue-500'>Doctors</span>
      </h1>

      <p className='text-sm text-gray-500 text-center max-w-md leading-6'>
        Meet our experienced specialists and find the right doctor for your healthcare needs.
      </p>

      {/* Doctor Cards */}

      <div className='w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5 pt-6'>

        {relatedDoctors.slice(0, 5).map((item) => (

          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`)
              window.scrollTo(0, 0)
            }}
            key={item._id}
            className='group bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:border-blue-300 hover:-translate-y-2 transition-all duration-300 ease-in-out'
          >

            {/* Doctor Image */}

            <div className='bg-blue-50 overflow-hidden'>

              <img
                className='w-full h-36 sm:h-44 object-cover object-top group-hover:scale-105 transition-transform duration-500'
                src={item.image}
                alt={item.name}
              />

            </div>

            {/* Doctor Details */}

            <div className='p-3 sm:p-4'>

              {/* Availability */}

              <div className='flex items-center gap-2 mb-2'>

                <span className='w-2 h-2 rounded-full bg-green-500'></span>

                <p className='text-xs font-medium text-green-600'>
                  Available
                </p>

              </div>

              {/* Name */}

              <p className='text-gray-800 font-semibold text-sm sm:text-base truncate group-hover:text-blue-600 transition-colors'>
                {item.name}
              </p>

              {/* Speciality */}

              <p className='text-gray-500 text-xs sm:text-sm mt-1'>
                {item.speciality}
              </p>

              {/* Fee */}

              <div className='border-t border-gray-100 mt-3 pt-3 flex items-center justify-between'>

                <span className='text-xs text-gray-500'>
                  Consultation
                </span>

                <span className='text-sm font-semibold text-blue-600'>
                  ${item.fees}
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* No Related Doctors */}

      {relatedDoctors.length === 0 && (

        <p className='text-gray-500 text-sm mt-8'>
          No related doctors found.
        </p>

      )}

    </div>
  )
}

export default RelatedDoctors
