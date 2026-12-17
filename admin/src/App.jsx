
import React, { useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { AdminContext } from './context/AdminContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import { Route, Routes } from 'react-router-dom'

import Dashboard from './pages/admin/Dashboard'
import AllAppointments from './pages/admin/AllAppointments'
import AddDoctor from './pages/admin/AddDoctor'
import DoctorsList from './pages/admin/DoctorsList'

const App = () => {

  const { adminToken } = useContext(AdminContext)

  return adminToken ? (

    <div className='min-h-screen'>

      <ToastContainer />

      <Navbar />

      <div className='flex w-full'>

        {/* Sidebar */}
        <div className='w-64 shrink-0 min-h-screen border-r border-gray-300'>
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className='flex-1 min-w-0 p-5'>

          <Routes>
            <Route path='/' element={<Dashboard />} />
            <Route path='/admin-dashboard' element={<Dashboard />} />
            <Route path='/all-appointments' element={<AllAppointments />} />
            <Route path='/add-doctor' element={<AddDoctor />} />
            <Route path='/doctor-list' element={<DoctorsList />} />
          </Routes>

        </div>

      </div>

    </div>

  ) : (

    <div>
      <ToastContainer />
      <Login />
    </div>

  )
}

export default App
