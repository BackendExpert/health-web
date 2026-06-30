import React, { useEffect, useState } from 'react'
import API from '../../../services/api'

const PatientData = ({ patientId, token }) => {
    const [patient, setPatient] = useState()

    useEffect(() => {
        const fetchpatientdata = async () => {
            const res = await API.get(`patient/fetch-patient/${patientId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            if (res.data.success === true) {
                setPatient(res.data.result)
            }
        }

        if (token) fetchpatientdata()
    }, [token, patientId])

    return (
        <div className="space-y-5">

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                    <div className="flex items-center gap-4">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-2xl font-bold text-indigo-700">
                            {patient?.fname?.charAt(0)?.toUpperCase()}
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">
                                {patient?.fname} {patient?.mname} {patient?.lname}
                            </h2>

                            <div className="mt-2 flex gap-2">
                                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                                    {patient?.gender}
                                </span>

                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                    {patient?.join_at}
                                </span>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                        NIC
                    </p>

                    <h3 className="mt-2 font-semibold text-gray-900">
                        {patient?.nic}
                    </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                        DOB
                    </p>

                    <h3 className="mt-2 font-semibold text-gray-900">
                        {patient?.dob}
                    </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                        Mobile
                    </p>

                    <h3 className="mt-2 font-semibold text-gray-900">
                        {patient?.mobile}
                    </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                        Joined
                    </p>

                    <h3 className="mt-2 font-semibold text-gray-900">
                        {patient?.join_at}
                    </h3>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-xs font-semibold uppercase text-gray-400">
                        Address
                    </p>

                    <h3 className="mt-2 font-semibold text-gray-900">
                        {patient?.address}
                    </h3>
                </div>

            </div>

        </div>
    )
}

export default PatientData