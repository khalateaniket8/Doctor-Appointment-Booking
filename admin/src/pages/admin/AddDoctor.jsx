
import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify';
import { AdminContext } from '../../context/AdminContext';
import axios from 'axios';

const AddDoctor = () => {

  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [experience, setExperience] = useState('1 Year');
  const [fees, setFees] = useState('');
  const [about, setAbout] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [degree, setDegree] = useState('');
  const [speciality, setSpeciality] = useState('General physician');

  const { backendUrl, adminToken } = useContext(AdminContext);

  const onSubmitHandler = async(e) => {
    e.preventDefault()

    if (!docImg) {
      return toast.error("image are required");
    };

    const formData = new FormData()
    formData.append('imageFile', docImg)
    formData.append('name', name)
    formData.append('email', email)
    formData.append('password', password)
    formData.append('fees', Number(fees))
    formData.append('experience', experience)
    formData.append('about', about)
    formData.append('address', JSON.stringify({ line1: address1, line2: address2 }))
    formData.append('degree', degree)
    formData.append('speciality', speciality)

    console.log("Admin Token:", adminToken);

    const {data} = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    })

    if(data.success){
    toast.success(data.message);
    setDocImg(false)
    setName('')
    setEmail('')
    setPassword('')
    setAbout('')
    setAddress1('')
    setAddress2('')
    setDegree('')
    setExperience('')
    setFees('')
    setSpeciality('')
  }else {
    toast.error(error);
  }
  };


  return (
    <div className='min-h-screen bg-[#f8faff] p-5 md:p-6'>

      <h2 className='text-lg font-medium text-gray-800 mb-5'>
        Add Doctor
      </h2>

      <form onSubmit={onSubmitHandler} className='bg-white border border-gray-200 rounded-sm p-5 md:p-6 max-w-[900px]'>

        {/* Upload Doctor Image */}

        <div className='flex items-center gap-4 mb-7'>

          <label htmlFor='doc-img' className='text-xs text-gray-500 cursor-pointer'>
            <img className='h-20 w-20' src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} />
          </label>
          <p> Upload doctor
            <br />
            picture</p>
          <input onChange={(e) => setDocImg(e.target.files[0])} type='file' id='doc-img' hidden />

        </div>

        {/* Two Column Form */}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4'>

          {/* Left Column */}

          <div className='flex flex-col gap-3'>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Doctor name</label>
              <input
                type='text'
                onChange={(e) => setName(e.target.value)}
                value={name}
                placeholder='Name'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Doctor Email</label>
              <input
                type='email'
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                placeholder='Your email'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Doctor Password</label>
              <input
                type='password'
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                placeholder='Password'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Experience</label>
              <select
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'>
                <option>Experience</option>
                <option>1 Year</option>
                <option>2 Years</option>
                <option>3 Years</option>
                <option>5 Years</option>
                <option>10 Years</option>
                <option>15 Years</option>
                <option>20 Years</option>
              </select>
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Fees</label>
              <input
                type='number'
                onChange={(e) => setFees(e.target.value)}
                value={fees}
                placeholder='Your fees'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

          </div>

          {/* Right Column */}

          <div className='flex flex-col gap-3'>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Speciality</label>
              <select
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'>
                <option>General physician</option>
                <option>Gynecologist</option>
                <option>Dermatologist</option>
                <option>Pediatricians</option>
                <option>Neurologist</option>
                <option>Gastroenterologist</option>
                <option>Cardiologist</option>
              </select>
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Education</label>
              <input
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                type='text'
                placeholder='Education'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

            <div className='flex flex-col'>
              <label className='text-xs text-[#454d70] mb-2'>Address</label>
              <input
                type='text'
                onChange={(e) => setAddress1(e.target.value)}
                value={address1}
                placeholder='Address 1'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

            <div className='flex flex-col'>
              <input
                type='text'
                onChange={(e) => setAddress2(e.target.value)}
                value={address2}
                placeholder='Address 2'
                className='w-full h-9 border border-gray-300 rounded px-3 text-xs outline-none focus:border-[#5f6fff]'
              />
            </div>

          </div>

        </div>

        {/* About Me */}

        <div className='flex flex-col mt-5'>

          <label className='text-xs text-[#454d70] mb-2'>About me</label>

          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            rows='5'
            placeholder='write about yourself'
            className='w-full border border-gray-300 rounded px-3 py-2 text-xs outline-none resize-none focus:border-[#5f6fff]'
          />

        </div>

        {/* Button */}

        <button
          type='submit'
          className='mt-4 w-[117px] h-[33px] bg-[#5f6fff] hover:bg-[#4657ed] text-white text-xs rounded-full transition'
        >
          Add doctor
        </button>

      </form>

    </div>
  )
}

export default AddDoctor
