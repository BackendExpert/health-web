import React, { useEffect, useState } from 'react'
import useForm from '../../hooks/useForm'
import { useAuth } from '../../context/AuthContext'
import API from '../../services/api'


const PatientSettings = () => {
    const token = localStorage.getItem('token')

    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)
    const { auth } = useAuth()
    const [patient, setPatient] = useState()

    useEffect(() => {
        const fetchpatientdata = async () => {
            const res = await API.get('patient/my-data', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            if (res.data.success === true) {
                setPatient(res.data.result)
            }
        }

        if (token) fetchpatientdata()
    }, [token])

    const { values, handleChange } = useForm({
        nic: '',
        fname: '',
        mname: '',
        lname: '',
        address: '',
        mobile: '',
        dob: '',
    })

    const headleUpdatePatientData = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await API.patch('patient/update-my-data', values, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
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



    return (
        <div className='mb-8'>
            <div className="md:flex justify-between">
                <div className="md:w-1/2 rounded-3xl bg-white border border-slate-200 overflow-hidden">
                    <div className="relative bg-gradient-to-r from-slate-900 via-indigo-800 to-blue-600 px-8 py-10">
                        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10"></div>
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10"></div>

                        <h2 className="text-3xl font-bold text-white">
                            Patient Profile
                        </h2>

                        <p className="text-blue-100 mt-2">
                            View your personal information.
                        </p>
                    </div>

                    <div className="p-7 space-y-5">

                        <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                                Email Address
                            </p>
                            <p className="mt-2 text-lg font-bold text-slate-800 break-all">
                                {auth?.email}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 transition-all duration-300 hover:shadow-lg hover:border-indigo-400">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    NIC
                                </p>
                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {patient?.nic || "-"}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 transition-all duration-300 hover:shadow-lg hover:border-indigo-400">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    Mobile
                                </p>
                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {patient?.mobile || "-"}
                                </p>
                            </div>

                        </div>

                        <div className="grid grid-cols-3 gap-4">

                            <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    First Name
                                </p>
                                <p className="mt-2 font-semibold text-slate-800">
                                    {patient?.fname || "-"}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    Middle Name
                                </p>
                                <p className="mt-2 font-semibold text-slate-800">
                                    {patient?.mname || "-"}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    Last Name
                                </p>
                                <p className="mt-2 font-semibold text-slate-800">
                                    {patient?.lname || "-"}
                                </p>
                            </div>

                        </div>

                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                Address
                            </p>
                            <p className="mt-2 leading-7 text-slate-700">
                                {patient?.address || "-"}
                            </p>
                        </div>

                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                Date of Birth
                            </p>
                            <p className="mt-2 font-semibold text-slate-800">
                                {patient?.dob ? new Date(patient.dob).toLocaleDateString() : "-"}
                            </p>
                        </div>

                    </div>
                </div>
                <div className="bg-white md:w-1/2 p-4 rounded md:ml-4 md:mt-0 mt-4">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem pariatur fugit doloremque quis voluptates fuga obcaecati tenetur asperiores tempora rerum corporis aperiam molestias provident tempore, animi vel. Error, porro reprehenderit.
                </div>
            </div>
        </div>
    )
}

export default PatientSettings