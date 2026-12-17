import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify';

const DoctorsList = () => {

  const { adminToken, backendUrl } = useContext(AdminContext);

  const [doctors, setDoctors] = useState([]);

  const getAllDoctors = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/admin/all-doctors', {
        headers: {
          Authorization: `Bearer ${adminToken}`
        }
      });

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const changeAvailability = async(docId) => {
    try {
      const {data} = await axios.post(backendUrl + '/api/admin/check-availability', {docId}, {headers: {
        Authorization: `Bearer ${adminToken}`
      }});

      if(data.success){
        toast.success(data.message);
        getAllDoctors();
      }
    } catch (error) {
      toast.error(data.message);
    }
  }

  useEffect(() => {
    if (adminToken) {
      getAllDoctors();
    }
  }, [adminToken]);

  useEffect(() => {
    if(adminToken){
      changeAvailability();
    }
  }, {adminToken});

  return (
    <div className='w-full'>

      <p className='text-xl font-medium text-gray-700 mb-5'>
        All Doctors
      </p>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>

        {
          doctors.map((item, index) => (
            <div
              key={item._id || index}
              className='border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-all duration-300'
            >

              <div className='bg-[#eaefff] flex items-center justify-center'>
                <img
                  className='w-full h-52 object-cover object-top'
                  src={item.image}
                  alt={item.name}
                />
              </div>

              <div className='p-4'>

                <p className='text-lg font-medium text-gray-800'>
                  {item.name}
                </p>

                <p className='text-sm text-gray-500 mt-1'>
                  {item.speciality}
                </p>

                <div className='flex items-center gap-2 mt-4 pt-3 border-t border-gray-100'>

                  <input
                  onChange={() => changeAvailability(item._id)}
                    type='checkbox'
                    checked={item.available}
                    readOnly
                    className='w-4 h-4 accent-[#5f6fff] cursor-pointer'
                  />

                  <p className='text-sm text-gray-600'>
                    Available
                  </p>

                </div>

              </div>

            </div>
          ))
        }

      </div>

      {doctors.length === 0 && (
        <p className='text-center text-gray-400 mt-10'>
          No doctors found
        </p>
      )}

    </div>
  )
}

export default DoctorsList