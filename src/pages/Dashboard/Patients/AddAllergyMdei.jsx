import React, { useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import useForm from '../../../hooks/useForm'
import API from '../../../services/api'
import DefaultInput from '../../../component/Form/DefaultInput'

const AddAllergyMdei = ({ patientId, token }) => {
    const { auth } = useAuth()
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(false)

    const { values, handleChange } = useForm({
        medicine: '',
        desc: '',
    })

    const headleAddAllergy = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await API.post(`patient/add-allergy-medicine/${patientId}`, values, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            if (res.data.success === true) {
                setToast({
                    success: true,
                    message: res.data.message
                })
                setTimeout(() => {
                    window.location.reload()
                }, 3000)
            }
            else {
                setToast({
                    success: false,
                    message:
                        res.data?.message ||
                        res.data?.error ||
                        "Request failed"
                })
            }
        }
        catch (err) {
            console.log(err)
        }
        finally {
            setLoading(false)
        }
    }

    if (auth?.role === 'doctor' || auth?.role === 'super_admin') {
        return (
            <div>
                <div className="">
                    <DefaultInput 
                        
                    />
                </div>
            </div>
        )
    }

}

export default AddAllergyMdei