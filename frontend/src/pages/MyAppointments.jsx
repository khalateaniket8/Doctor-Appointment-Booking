
import React, { useState } from 'react'
import { doctors } from '../assets/assets'

const MyAppointments = () => {

  // Demo appointment data
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: doctors[0],
      date: '2026-12-15',
      time: '10:30 AM',
      status: 'Confirmed'
    },
    {
      id: 2,
      doctor: doctors[1],
      date: '2026-12-18',
      time: '02:00 PM',
      status: 'Confirmed'
    }
  ].filter(item => item.doctor))

  const handleCancel = (id) => {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (confirmCancel) {
      setAppointments(prev =>
        prev.filter(item => item.id !== id)
      )
    }
  }

const bookingAppointmentHnadler = () => {
  try {
    
  } catch (error) {
    
  }
}

  return (
    <div className='max-w-5xl mx-auto px-4 py-10'>

      <h1 className='text-2xl font-semibold text-gray-800 mb-8'>
        My Appointments
      </h1>

      {appointments.length > 0 ? (

        <div className='flex flex-col gap-5'>

          {appointments.map((item) => (

            <div
              key={item.id}
              className='flex flex-col sm:flex-row gap-5 border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all'
            >

              {/* Doctor Image */}
              <div className='w-full sm:w-40 h-44 sm:h-40 bg-blue-50 rounded-lg overflow-hidden'>
                <img
                  src={item.doctor.image}
                  alt={item.doctor.name}
                  className='w-full h-full object-cover object-top'
                />
              </div>

              {/* Doctor Details */}
              <div className='flex-1 flex flex-col justify-between'>

                <div>
                  <h2 className='text-lg font-semibold text-gray-800'>
                    {item.doctor.name}
                  </h2>

                  <p className='text-gray-500 text-sm mt-1'>
                    {item.doctor.speciality}
                  </p>

                  <div className='mt-4 text-sm text-gray-600 space-y-2'>

                    <p className='font-medium text-gray-800'>
                      Appointment Details:
                    </p>

                    <p>
                      Date: <span className='text-gray-500'>{item.date}</span>
                    </p>

                    <p>
                      Time: <span className='text-gray-500'>{item.time}</span>
                    </p>

                    <p>
                      Fees: <span className='text-gray-500'>₹{item.doctor.fees}</span>
                    </p>

                  </div>
                </div>

                {/* Status */}
                <div className='mt-5'>
                  <span className='inline-block bg-green-50 text-green-600 text-xs font-medium px-3 py-1 rounded-full'>
                    {item.status}
                  </span>
                </div>

              </div>

              {/* Buttons */}
              <div className='flex sm:flex-col justify-center gap-3 sm:w-44'>

                <button
                  onClick={() => handleCancel(item.id)}
                  className='flex-1 border border-red-500 text-red-500 rounded-lg py-2 px-3 text-sm hover:bg-red-500 hover:text-white transition-all'
                >
                  Cancel Appointment
                </button>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <div className='text-center py-16 border border-gray-200 rounded-xl'>
          <h2 className='text-xl font-semibold text-gray-700'>
            No Appointments Found
          </h2>

          <p className='text-sm text-gray-500 mt-2'>
            You have not booked any appointments yet.
          </p>
        </div>

      )}

    </div>
  )
}

export default MyAppointments
