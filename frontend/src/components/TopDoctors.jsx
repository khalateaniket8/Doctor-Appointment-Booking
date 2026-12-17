import React from 'react'
import { doctors } from '../assets/assets'
import {useNavigate} from 'react-router-dom'

const TopDoctors = () => {
    const navigate = useNavigate();
    return (
        <div>
            <h2 className='flex items-center justify-center text-3xl font-bold mb-5'>Top Doctors to Book</h2>
            <p className='flex items-center justify-center text-sm text-gray-400'>Lorem ipsum dolor, sit amet consectetur adipisicing.</p>

            <div className='grid grid-cols-5 mt-7 mx-auto gap-7 rounded-full ml-10 cursor-pointer'>
                {
                    doctors.slice(0, 10).map((item, index) => (
                        <div className='border border-gray-200 shadow-2xl rounded-2xl p-3 overflow-hidden w-50 mx-auto bg-gray-100 hover:bg-gray-300 transition-all duration-300 hover:-translate-y-0.5
    active:scale-95'>
                            <img onClick={() => navigate(`/appointment/${item._id}`)} className='h-40 w-40 bg-gray-100 object-fit border-b-2 border-b-gray-300 mb-2' src={item.image} />

                            <div className='flex flex-cols gap-3 text-red-500'>
                                <p className='h-2 w-2 bg-red-500 rounded-full mt-2 text-sm'></p>
                                <span>Availble</span>
                            </div>

                            <div>
                                <h2 className='font-bold'>{item.name}</h2>
                            </div>

                            <div>
                                <h2 className='text-sm font-light'>{item.speciality}</h2>
                            </div>
                        </div>
                    ))
                }
            </div>

            <div className="flex items-center justify-center">
                <button
                onClick={() => {navigate('/doctors')}}
                className="mt-5 px-8 py-2.5 text-base font-semibold
    bg-green-600 text-white rounded-full
    shadow-md hover:bg-green-700
    hover:shadow-lg hover:-translate-y-0.5
    active:scale-95
    transition-all duration-300 ease-in-out">
                    More
                </button>
            </div>
        </div>
    )
}

export default TopDoctors
