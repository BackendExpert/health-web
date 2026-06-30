import React, { useEffect, useMemo, useState } from 'react'
import API from '../../../services/api'

const Patients = () => {
    const token = localStorage.getItem('token')

    const [patients, setPatients] = useState([])
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)

    const itemsPerPage = 15

    useEffect(() => {
        const fetchallpatients = async () => {
            const res = await API.get('patient/fetch-patients', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            if (res.data.success === true) {
                setPatients(res.data.result)
            }
        }

        if (token) fetchallpatients()
    }, [token])

    const filteredPatients = useMemo(() => {
        return patients.filter((patient) => {
            const keyword = search.toLowerCase()

            const fullname =
                `${patient.fname || ''} ${patient.mname || ''} ${patient.lname || ''}`.toLowerCase()

            const nic = (patient.nic || '').toLowerCase()

            return fullname.includes(keyword) || nic.includes(keyword)
        })
    }, [patients, search])

    useEffect(() => {
        setCurrentPage(1)
    }, [search])

    const totalPages = Math.ceil(filteredPatients.length / itemsPerPage)

    const currentPatients = filteredPatients.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    return (
        <div className="space-y-6">

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Patients
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Total Patients : {filteredPatients.length}
                        </p>
                    </div>

                    <input
                        type="text"
                        placeholder="Search by Name or NIC..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full md:w-96 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />

                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
                <div className="overflow-x-auto">

                    <table className="hidden md:table w-full bg-white">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50">
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">#</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">NIC</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Gender</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mobile</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Join At</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>

                        <tbody>

                            {
                                currentPatients.length > 0 ? (
                                    currentPatients.map((data, index) => (
                                        <tr
                                            key={data._id}
                                            className="border-b border-gray-100 hover:bg-gray-50 transition-all"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-600">
                                                {(currentPage - 1) * itemsPerPage + index + 1}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700">
                                                        {data.fname?.charAt(0)?.toUpperCase()}
                                                    </div>

                                                    <p className="font-semibold text-gray-900">
                                                        {data.fname} {data.mname} {data.lname}
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {data.nic}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                    {data.gender}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-gray-600">
                                                {data.mobile}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                                    {data.join_at}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <a href={`/dashboard/view-patient/${data._id}`}>
                                                    <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-100">
                                                        View
                                                    </button>
                                                </a>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="py-10 text-center text-gray-500"
                                        >
                                            No patients found
                                        </td>
                                    </tr>
                                )
                            }

                        </tbody>
                    </table>

                    <div className="space-y-4 bg-white p-4 md:hidden">

                        {
                            currentPatients.length > 0 ? (
                                currentPatients.map((data, index) => (
                                    <div
                                        key={data._id}
                                        className="rounded-2xl border border-gray-200 p-4 shadow-sm"
                                    >
                                        <div className="flex items-center gap-3">

                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-lg font-bold text-indigo-700">
                                                {data.fname?.charAt(0)?.toUpperCase()}
                                            </div>

                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900">
                                                    {data.fname} {data.mname} {data.lname}
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    Patient #{(currentPage - 1) * itemsPerPage + index + 1}
                                                </p>
                                            </div>

                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                {data.gender}
                                            </span>

                                        </div>

                                        <div className="mt-4 space-y-3">

                                            <div>
                                                <p className="text-xs uppercase text-gray-400">
                                                    NIC
                                                </p>

                                                <p>{data.nic}</p>
                                            </div>

                                            <div>
                                                <p className="text-xs uppercase text-gray-400">
                                                    Mobile
                                                </p>

                                                <p>{data.mobile}</p>
                                            </div>

                                            <div>
                                                <p className="text-xs uppercase text-gray-400">
                                                    Joined At
                                                </p>

                                                <p>{data.join_at}</p>
                                            </div>

                                            <a href={`/dashboard/view-patient/${data._id}`}>
                                                <button className="w-full rounded-xl border border-gray-200 py-3 font-medium hover:bg-gray-100">
                                                    View Patient
                                                </button>
                                            </a>

                                        </div>

                                    </div>
                                ))
                            ) : (
                                <div className="py-10 text-center text-gray-500">
                                    No patients found
                                </div>
                            )
                        }

                    </div>

                </div>
            </div>

            {
                totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-center gap-2">

                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="rounded-xl border border-gray-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        {
                            Array.from({ length: totalPages }, (_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`h-10 w-10 rounded-xl border ${
                                        currentPage === i + 1
                                            ? 'border-indigo-600 bg-indigo-600 text-white'
                                            : 'border-gray-300 bg-white'
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))
                        }

                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages}
                            className="rounded-xl border border-gray-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>
                )
            }

        </div>
    )
}

export default Patients