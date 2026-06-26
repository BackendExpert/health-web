import React from 'react'
import { useAuth } from '../../context/AuthContext'
import PatientSettings from './PatientSettings'

const Settings = () => {
    const token = localStorage.getItem('token')
    const { auth } = useAuth()
    
    if(auth?.role === 'patient'){
        return (
            <PatientSettings />
        )
    }

    return (
        <div>Settings {auth?.role}</div>
    )
}

export default Settings