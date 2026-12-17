
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

  const [isSignup, setIsSignup] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      if (isSignup) {

        // Signup API
        const { data } = await axios.post(
          backendUrl + '/api/auth/register',
          {
            name,
            email,
            password
          },
          {
            withCredentials: true
          }
        )

        if (data.success) {
          toast.success(data.message)

          setName('')
          setEmail('')
          setPassword('')

          setIsSignup(false)
        } else {
          toast.error(data.message)
        }

      } else {

        // Login API
        const { data } = await axios.post(
          backendUrl + '/api/auth/login',
          {
            email,
            password
          },
          {
            withCredentials: true
          }
        )

        if (data.success) {
          toast.success(data.message)

          setEmail('')
          setPassword('')

          navigate('/')
        } else {
          toast.error(data.message)
        }
      }

    } catch (error) {
      console.log(error)

      toast.error(
        error.response?.data?.message || 'Something went wrong'
      )
    }
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center px-4 py-10'>

      <form
        onSubmit={handleSubmit}
        className='w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-lg p-8'
      >

        <h1 className='text-3xl font-semibold text-gray-800 text-center'>
          {isSignup ? 'Create Account' : 'Welcome Back'}
        </h1>

        <p className='text-gray-500 text-sm text-center mt-2 mb-8'>
          {isSignup
            ? 'Create your account to book appointments'
            : 'Login to book your doctor appointments'}
        </p>

        {isSignup && (
          <div className='mb-5'>
            <label className='block text-gray-700 font-medium mb-2'>
              Full Name
            </label>

            <input
              type='text'
              placeholder='Enter your full name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500'
            />
          </div>
        )}

        <div className='mb-5'>
          <label className='block text-gray-700 font-medium mb-2'>
            Email Address
          </label>

          <input
            type='email'
            placeholder='Enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500'
          />
        </div>

        <div className='mb-6'>
          <label className='block text-gray-700 font-medium mb-2'>
            Password
          </label>

          <input
            type='password'
            placeholder='Enter your password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className='w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500'
          />
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all'
        >
          {isSignup ? 'Create Account' : 'Login'}
        </button>

        <p className='text-center text-sm text-gray-600 mt-6'>
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type='button'
            onClick={() => setIsSignup(!isSignup)}
            className='text-blue-600 font-semibold ml-1 hover:underline'
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>

      </form>
    </div>
  )
}

export default Login