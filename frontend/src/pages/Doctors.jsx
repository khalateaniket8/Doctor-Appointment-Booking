
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { doctors, specialityData } from '../assets/assets'

const Doctors = () => {

  const { speciality } = useParams()
  const navigate = useNavigate()

  const [filterDoc, setFilterDoc] = useState([])

  useEffect(() => {
    if (speciality) {
      const filtered = doctors.filter(
        (doc) =>
          doc.speciality.toLowerCase().trim() ===
          decodeURIComponent(speciality).toLowerCase().trim()
      )

      setFilterDoc(filtered)
    } else {
      setFilterDoc(doctors)
    }
  }, [speciality])

  return (
    <div className='flex flex-col sm:flex-row gap-5 mt-5'>

      {/* Speciality Filter */}
      <div className='flex flex-col gap-4 text-sm text-gray-600'>
        {specialityData.map((item) => (
          <p
            key={item.speciality}
            onClick={() =>
              speciality === item.speciality
                ? navigate('/doctors')
                : navigate(`/doctors/${encodeURIComponent(item.speciality)}`)
            }
            className={`cursor-pointer px-4 py-2 border rounded-lg hover:bg-blue-100 ${
              speciality === item.speciality ? 'bg-blue-100 text-black' : ''
            }`}
          >
            {item.speciality}
          </p>
        ))}
      </div>

      {/* Doctors List */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>

        {filterDoc.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/appointment/${item._id}`)}
            className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-300'
          >
            <img
              className='bg-blue-50 w-full'
              src={item.image}
              alt={item.name}
            />

            <div className='p-4'>
              <p className='text-green-500 text-sm'>● Available</p>
              <p className='font-semibold text-gray-800'>{item.name}</p>
              <p className='text-sm text-gray-500'>{item.speciality}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Doctors
