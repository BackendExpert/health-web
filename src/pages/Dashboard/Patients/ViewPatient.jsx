import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../../../services/api'
import PatientData from './PatientData'
import AllergyMedi from './AllergyMedi'
import AddAllergyMdei from './AddAllergyMdei'

const ViewPatient = () => {
    const { id } = useParams()
    const token = localStorage.getItem('token')
    const [patient, setPatient] = useState()

    useEffect(() => {
        const fetchpatientdata = async () => {
            const res = await API.get(`patient/fetch-patient/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            if (res.data.success === true) {
                setPatient(res.data.result)
            }
        }

        if (token) fetchpatientdata()
    }, [token, id])

    return (
        <div>
            <div className="">
                <PatientData patientId={id} token={token} />
            </div>
            <div className="">
                <AllergyMedi patientId={id} token={token} />
            </div>
            <div className="">
                <AddAllergyMdei patientId={id} token={token} />
            </div>
        </div>
    )
}

export default ViewPatient