
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets, doctors } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'

const Appointment = () => {

  const { docId } = useParams()

  const [docInfo, setDocInfo] = useState(null)

  const fetchDocInfo = () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
  }

  useEffect(() => {
    fetchDocInfo()
  }, [docId])

  const [selectedDate, setSelectedDate] = useState('')
  const [selectedSlot, setSelectedSlot] = useState('')
  const [bookedSlots, setBookedSlots] = useState({})

  // Generate next 7 available dates
  const generateDates = () => {
    const dates = []
    let currentDate = new Date()

    while (dates.length < 7) {

      currentDate.setDate(currentDate.getDate() + 1)

      // Sunday closed
      if (currentDate.getDay() !== 0) {

        const date = new Date(currentDate)

        dates.push({
          fullDate: [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0')
          ].join('-'),

          day: date.toLocaleDateString('en-US', {
            weekday: 'short'
          }),

          date: date.getDate(),

          month: date.toLocaleDateString('en-US', {
            month: 'short'
          })
        })
      }
    }

    return dates
  }

  const availableDates = generateDates()

  // Generate time slots
  const generateTimeSlots = () => {

    const slots = []

    for (let hour = 10; hour < 17; hour++) {

      for (let minute of [0, 30]) {

        const time = new Date()
        time.setHours(hour, minute, 0, 0)

        slots.push(
          time.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          })
        )
      }
    }

    return slots
  }

  const allSlots = generateTimeSlots()

  // Filter booked slots
  const filteredSlots = allSlots.filter(slot => {

    const key = `${docId}-${selectedDate}`

    return !bookedSlots[key]?.includes(slot)

  })

  // Book appointment
  const handleBooking = () => {

    if (!selectedDate || !selectedSlot) {
      alert('Please select date and time')
      return
    }

    const key = `${docId}-${selectedDate}`

    setBookedSlots(prev => ({
      ...prev,
      [key]: [...(prev[key] || []), selectedSlot]
    }))

    alert(`Appointment booked successfully!
Doctor: ${docInfo.name}
Date: ${selectedDate}
Time: ${selectedSlot}`)

    setSelectedSlot('')
  }

  if (!docInfo) {
    return <p className="text-center mt-20">Doctor not found</p>
  }

  return (

    <div className='mt-5 mx-auto ml-20'>

      {/* Doctor Information */}

      <div className='flex gap-10'>

        <div className='border w-[20%] ml-3 bg-blue-500 rounded-2xl'>

          <img
            className='h-60 w-full object-cover rounded-2xl'
            src={docInfo.image}
            alt=''
          />

        </div>

        <div className='border w-[50%] p-3 bg-white shadow-2xl rounded-2xl'>

          <div className='flex gap-2'>

            <h2 className='font-bold text-xl'>
              {docInfo.name}
            </h2>

            <img
              className='h-4 mt-2'
              src={assets.verified_icon}
              alt=''
            />

          </div>

          <div className='text-sm font-light flex gap-3'>

            <h3>{docInfo.degree}</h3>

            <h3>{docInfo.speciality}</h3>

            <h4 className='border rounded-full pl-2 text-sm pr-3 border-gray-200'>
              {docInfo.experience}
            </h4>

          </div>

          <div>

            <span className='font-medium'>About</span>

            <p className='text-sm mb-3'>
              {docInfo.about}
            </p>

          </div>

          <div>

            <h3>
              Appointment fee:
              <span className='font-bold'> ${docInfo.fees}</span>
            </h3>

          </div>

        </div>

      </div>

      {/* Appointment Booking Section */}

      <div className='mt-10 ml-3'>

        <h2 className='font-bold text-xl mb-5'>
          Book Appointment
        </h2>

        {/* Available Dates */}

        <h3 className='font-semibold mb-4'>
          Select Available Date
        </h3>

        <div className='flex flex-wrap gap-3 mb-8'>

          {availableDates.map((item) => (

            <button
              key={item.fullDate}
              onClick={() => {
                setSelectedDate(item.fullDate)
                setSelectedSlot('')
              }}
              className={`border rounded-xl p-4 min-w-20 transition-all
                ${
                  selectedDate === item.fullDate
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white hover:border-blue-500'
                }`}
            >

              <p>{item.day}</p>

              <p className='text-xl font-bold'>
                {item.date}
              </p>

              <p>{item.month}</p>

            </button>

          ))}

        </div>

        {/* Available Time Slots */}

        {selectedDate && (

          <div>

            <h3 className='font-semibold mb-4'>
              Available Time Slots
            </h3>

            <div className='flex flex-wrap gap-3 mb-6'>

              {filteredSlots.length > 0 ? (

                filteredSlots.map((slot) => (

                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`border rounded-full px-5 py-2 transition-all
                      ${
                        selectedSlot === slot
                          ? 'bg-blue-500 text-white border-blue-500'
                          : 'hover:border-blue-500'
                      }`}
                  >

                    {slot}

                  </button>

                ))

              ) : (

                <p className='text-red-500'>
                  No slots available for this date.
                </p>

              )}

            </div>

            {/* Book Button */}

            <button
              onClick={handleBooking}
              disabled={!selectedSlot}
              className='bg-blue-500 text-white px-8 py-3 rounded-lg
              hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed'
            >

              Book Appointment

            </button>

          </div>

        )}

      </div>
       {/* related doctors */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality}/>

    </div>

  )
}

export default Appointment
