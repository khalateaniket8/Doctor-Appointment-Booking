
import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios'

const Login = () => {
    const [state, setState] = useState('Admin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const {setAdminToken, backendUrl} = useContext(AdminContext)

    const onSubmitHandler = async(e) => {
        e.preventDefault();
       
        try {
        if(state === 'Admin'){
            const {data} = await axios.post(backendUrl + '/api/admin/login',{email, password})

            if(data.success){
                localStorage.setItem('adminToken',data.token);
                setAdminToken(data.token);
                toast.success(data.message);
            } else {
                toast.error(error);
            }
        } else {
            
        }
        } catch (error) {
            console.log("submit handler error", error);
        }
};

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4'>

            <div className='w-full max-w-md bg-white border border-gray-100 rounded-2xl p-8 shadow-xl'>

                {/* Heading */}
                <div className='text-center mb-8'>
                    <div className='w-16 h-16 mx-auto flex items-center justify-center bg-blue-100 rounded-full mb-4'>
                        <span className='text-3xl'>🩺</span>
                    </div>

                    <h1 className='text-3xl font-bold text-gray-800'>
                        {state} <span className='text-blue-600'>Login</span>
                    </h1>

                    <p className='text-gray-500 text-sm mt-2'>
                        Welcome back! Please login to your account.
                    </p>
                </div>

                {/* Email */}
                <div className='mb-5'>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                        Email Address
                    </label>

                    <input
                        type='email'
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        placeholder='Enter your email'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                    />
                </div>

                {/* Password */}
                <div className='mb-6'>
                    <label className='block text-sm font-semibold text-gray-700 mb-2'>
                        Password
                    </label>

                    <input
                        type='password'
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        placeholder='Enter your password'
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                    />
                </div>

                {/* Login Button */}
                <button
                    type='submit'
                    className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition duration-300'
                >
                    Login
                </button>

                {/* Toggle */}
                <div className='text-center mt-6 text-sm text-gray-600'>
                    {state === 'Admin' ?
                        <p>
                            Doctor Login?
                            <span
                                onClick={() => setState('Doctor')}
                                className='text-blue-600 font-semibold cursor-pointer hover:underline ml-1'
                            >
                                Click here
                            </span>
                        </p>
                        :
                        <p>
                            Admin Login?
                            <span
                                onClick={() => setState('Admin')}
                                className='text-blue-600 font-semibold cursor-pointer hover:underline ml-1'
                            >
                                Click here
                            </span>
                        </p>
                    }
                </div>

            </div>
        </form>
    )
}

export default Login
