
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [isEdit, setIsEdit] = useState(false)

  const [image, setImage] = useState(assets.profile_pic)

  const [imageFile, setImageFile] = useState(null)

  const [loading, setLoading] = useState(false)

  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    gender: '',
    birthday: ''
  })

  // GET PROFILE
  const fetchProfile = async () => {
    try {
      const { data } = await axios.get(
        'http://localhost:3000/api/auth/profile',
        { withCredentials: true }
      )

      if (data.success) {
        const user = data.userProfile;

        setUserData({
          name: user.name || '',
          email: user.email || '',
          phone: user.phone || '',
          address: typeof user.address === 'object'
            ? Object.values(user.address || {}).join(', ')
            : user.address || '',
          gender: user.gender || '',
          birthday: user.dob && user.dob !== 'not selected'
            ? user.dob.substring(0, 10)
            : ''
        })

        setImage(user.image || assets.profile_pic)
      }

    } catch (error) {
      console.log(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    fetchProfile()
  }, [])

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    })
  }

  const handleImage = (e) => {
    const file = e.target.files[0]

    if (file) {
      setImageFile(file)
      setImage(URL.createObjectURL(file))
    }
  }

  // UPDATE PROFILE
  const handleSave = async () => {
    try {
      setLoading(true)

      const formData = new FormData()

      formData.append('name', userData.name)
      formData.append('email', userData.email)
      formData.append('phone', userData.phone)
      formData.append('gender', userData.gender)
      formData.append('dob', userData.birthday)

      formData.append(
        'address',
        JSON.stringify({ street: userData.address })
      )

      if (imageFile) {
        formData.append('image', imageFile)
      }

      const { data } = await axios.put(
        'http://localhost:3000/api/auth/update',
        formData,
        {
          withCredentials: true
        }
      )

      if (data.success) {
        alert(data.message)
        setIsEdit(false)
        setImageFile(null)
        fetchProfile()
      }

    } catch (error) {
      alert(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='max-w-5xl mx-auto px-4 py-10'>

      {/* Profile Image */}
      <div className='flex items-center gap-3 mb-6'>

        <img
          src={image}
          alt='Profile'
          className='w-28 h-28 rounded-lg object-cover'
        />

        <label className='w-28 h-28 bg-blue-50 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-blue-100 transition-all'>

          <span className='text-4xl text-blue-400'>+</span>

          <span className='text-xs text-gray-500 mt-1'>
            Upload Image
          </span>

          <input
            type='file'
            accept='image/*'
            onChange={handleImage}
            className='hidden'
          />

        </label>

      </div>

      {/* Name */}
      <div className='max-w-xl'>

        {isEdit ? (
          <input
            type='text'
            name='name'
            value={userData.name}
            onChange={handleChange}
            className='text-2xl font-medium border-b border-gray-300 outline-none w-full py-2 mb-5'
          />
        ) : (
          <h1 className='text-2xl font-medium text-gray-800 border-b border-gray-300 pb-3 mb-5'>
            {userData.name}
          </h1>
        )}

        {/* Contact Information */}
        <div className='mb-8'>

          <p className='text-gray-500 text-sm font-medium mb-4'>
            CONTACT INFORMATION
          </p>

          <div className='grid grid-cols-[100px_1fr] gap-y-4 text-sm'>

            <p className='text-gray-600'>Email id:</p>

            {isEdit ? (
              <input
                type='email'
                name='email'
                value={userData.email}
                onChange={handleChange}
                className='border-b border-gray-300 outline-none p-1'
              />
            ) : (
              <p className='text-blue-500'>{userData.email}</p>
            )}

            <p className='text-gray-600'>Phone:</p>

            {isEdit ? (
              <input
                type='text'
                name='phone'
                value={userData.phone}
                onChange={handleChange}
                className='border-b border-gray-300 outline-none p-1'
              />
            ) : (
              <p className='text-gray-700'>{userData.phone}</p>
            )}

            <p className='text-gray-600'>Address:</p>

            {isEdit ? (
              <textarea
                name='address'
                value={userData.address}
                onChange={handleChange}
                className='border border-gray-300 rounded-md outline-none p-2'
              />
            ) : (
              <p className='text-gray-700 leading-6'>
                {userData.address}
              </p>
            )}

          </div>
        </div>

        {/* Basic Information */}
        <div className='mb-8'>

          <p className='text-gray-500 text-sm font-medium mb-4'>
            BASIC INFORMATION
          </p>

          <div className='grid grid-cols-[100px_1fr] gap-y-4 text-sm'>

            <p className='text-gray-600'>Gender:</p>

            {isEdit ? (
              <select
                name='gender'
                value={userData.gender}
                onChange={handleChange}
                className='border border-gray-300 rounded-md p-2 outline-blue-500 w-fit'
              >
                <option value='Male'>Male</option>
                <option value='Female'>Female</option>
                <option value='Other'>Other</option>
              </select>
            ) : (
              <p className='text-gray-700'>{userData.gender}</p>
            )}

            <p className='text-gray-600'>Birthday:</p>

            {isEdit ? (
              <input
                type='date'
                name='birthday'
                value={userData.birthday}
                onChange={handleChange}
                className='border border-gray-300 rounded-md p-2 outline-blue-500 w-fit'
              />
            ) : (
              <p className='text-gray-700'>{userData.birthday}</p>
            )}

          </div>
        </div>

        {/* Buttons */}
        <div className='flex items-center gap-4'>

          {isEdit ? (
            <button
              onClick={handleSave}
              disabled={loading}
              className='border border-blue-500 text-blue-600 px-8 py-2 rounded-full hover:bg-blue-500 hover:text-white transition-all disabled:opacity-50'
            >
              {loading ? 'Saving...' : 'Save Information'}
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className='border border-gray-400 text-gray-700 px-8 py-2 rounded-full hover:bg-gray-800 hover:text-white transition-all'
            >
              Edit
            </button>
          )}

        </div>

      </div>
    </div>
  )
}

export default MyProfile
