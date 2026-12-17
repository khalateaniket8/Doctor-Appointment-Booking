import axios from 'axios';
import React, { Children, createContext, useState } from 'react'
import { toast } from 'react-toastify';

export const AdminContext = createContext()

const AdminContextProvider = ({children}) => {

    const [adminToken, setAdminToken] = useState('');

    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const value = {
      adminToken, setAdminToken, backendUrl
    }

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  )
}

export default AdminContextProvider;
