import React from 'react'
import { specialityData } from '../assets/assets'
import {Link} from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality'>
            <div className=''>
                <h2 className='mt-10 text-3xl font-bold flex items-center justify-center'>Find By Speciality</h2>
                <p className='flex items-center justify-center mt-3 font-light'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, necessitatibus.</p>
            </div>

            <div className='flex flex-wrap gap-7 items-center justify-center mb-10 mt-5'>
                {
                    specialityData.map((item, index) => (
                        <Link key={index} to={`/doctors/${item.speciality}`}>
                            <img className='w-22 h-22' src={item.image} alt='' />
                            <p>{item.speciality}</p>
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}

export default SpecialityMenu
