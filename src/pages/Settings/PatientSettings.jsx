import React, { useEffect, useState } from 'react'
import useForm from '../../hooks/useForm'
import { useAuth } from '../../context/AuthContext'
import API from '../../services/api'
import DefaultInput from '../../component/Form/DefaultInput'
import TextAreaInput from '../../component/Form/TextAreaInput'
import Dropdown from '../../component/Form/Dropdown'
import DateInput from '../../component/Form/DateInput'
import DefaultButton from '../../component/Buttons/DefaultButton'
import Toast from '../../component/Toast/Toast'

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
                setValues({
                    nic: res.data.result.nic || "",
                    fname: res.data.result.fname || "",
                    mname: res.data.result.mname || "",
                    lname: res.data.result.lname || "",
                    address: res.data.result.address || "",
                    mobile: res.data.result.mobile || "",
                    gender: (res.data.result.gender || "").trim().toLowerCase(),
                    dob: res.data.result.dob ? res.data.result.dob.split("T")[0] : "",
                });
            }
        }

        if (token) fetchpatientdata()
    }, [token])

    const { values, handleChange, setValues } = useForm({
        nic: '',
        fname: '',
        mname: '',
        lname: '',
        address: '',
        mobile: '',
        gender: '',
        dob: '',
    });

    const headleUpdatePatientData = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const payload = {
                nic: values.nic || patient?.nic,
                fname: values.fname || patient?.fname,
                mname: values.mname || patient?.mname,
                lname: values.lname || patient?.lname,
                address: values.address || patient?.address,
                mobile: values.mobile || patient?.mobile,
                gender: values.gender || patient?.gender,
                dob: values.dob || (patient?.dob ? patient.dob.split("T")[0] : ""),
            };
            const res = await API.patch('patient/update-patient-data', payload, {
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
            {toast && (
                <div className="fixed top-6 right-6 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}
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

                        <div className="md:grid grid-cols-3 gap-4">

                            <div className="md:mb-0 mb-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 transition-all duration-300 hover:shadow-lg hover:border-indigo-400">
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


                            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 transition-all duration-300 hover:shadow-lg hover:border-indigo-400">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    Gender
                                </p>
                                <p className="mt-2 text-lg font-bold text-slate-800">
                                    {patient?.gender || "-"}
                                </p>
                            </div>

                        </div>

                        <div className="md:grid grid-cols-3 gap-4">

                            <div className="md:mb-0 mb-4 rounded-2xl bg-slate-50 p-5 border border-slate-200">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                                    First Name
                                </p>
                                <p className="mt-2 font-semibold text-slate-800">
                                    {patient?.fname || "-"}
                                </p>
                            </div>

                            <div className="md:mb-0 mb-4 rounded-2xl bg-slate-50 p-5 border border-slate-200">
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
                    <div className="mb-4">
                        <h1 className="text-lg font-bold text-gray-500">
                            Patient Information
                        </h1>
                    </div>
                    <form onSubmit={headleUpdatePatientData} method="post">
                        <div className="md:flex justify-between">
                            <div className="md:w-1/2 p-2">
                                <DefaultInput
                                    label={"Enter NIC Number"}
                                    name={'nic'}
                                    value={values.nic}
                                    placeholder={"NIC Number"}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="md:w-1/2 p-2">
                                <DefaultInput
                                    label={"Enter First Name"}
                                    name={'fname'}
                                    value={values.fname}
                                    placeholder={"John"}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div className="md:flex justify-between">
                            <div className="md:w-1/2 p-2">
                                <DefaultInput
                                    label={"Enter Middle Number"}
                                    name={'mname'}
                                    value={values.mname}
                                    placeholder={"Middle Name"}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="md:w-1/2 p-2">
                                <DefaultInput
                                    label={"Enter Last Name"}
                                    name={'lname'}
                                    value={values.lname}
                                    placeholder={"Last Name"}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div className="">
                            <TextAreaInput
                                label={"Enter Address"}
                                name={'address'}
                                value={values.address}
                                placeholder='88, Cross Street, You City'
                                onChange={handleChange}
                            />
                        </div>
                        <div className="md:flex justify-between">
                            <div className="md:w-1/2 p-2">
                                <DefaultInput
                                    label={"Enter Mobile Number"}
                                    name={'mobile'}
                                    value={values.mobile}
                                    placeholder={"+94 07XXXXXXXX"}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="md:w-1/2 p-2">
                                <Dropdown
                                    label="Select Gender"
                                    name="gender"
                                    value={values.gender}
                                    onChange={handleChange}
                                    options={[
                                        { label: "Male", value: "male" },
                                        { label: "Female", value: "female" },
                                        { label: "Other", value: "other" }
                                    ]}
                                />
                            </div>
                        </div>
                        <div className="">
                            <DateInput
                                label={"Enter Date of Birth"}
                                name="dob"
                                value={values.dob}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="">
                            <DefaultButton
                                type='submit'
                                label={loading ? 'Updating Information' : 'Update Information'}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default PatientSettings