import React, { useEffect, useState } from 'react'
import API from '../../../services/api'

const Users = () => {
    const token = localStorage.getItem('token')
    const [users, setUsers] = useState([])

    useEffect(() => {
        const fetchallusers = async () => {
            const res = await API.get('user/users', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            if (res.data.success === true) {
                setUsers(res.data.result)
            }
        }

        if (token) fetchallusers()
    }, [token])

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <div className="overflow-x-auto">
                <table className="hidden md:table w-full bg-white">
                    <thead>
                        <tr className="border-b border-gray-200 bg-gray-50">
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">#</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Username</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Role</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            users.map((data, index) => {
                                return (
                                    <tr
                                        key={index}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition-all"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-gray-600">
                                                {index + 1}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 font-bold">
                                                    {data.email?.charAt(0)?.toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-gray-900">
                                                        {data.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {data.email}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                {data.role?.role}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <a href={`/dashboard/user/${data._id}`}>
                                                <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all">
                                                    View
                                                </button>
                                            </a>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>

                <div className="md:hidden p-4 space-y-4 bg-white">
                    {
                        users.map((data, index) => {
                            return (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-gray-200 p-4 shadow-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 font-bold">
                                            {data.email?.charAt(0)?.toUpperCase()}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-gray-900 truncate">
                                                {data.email}
                                            </h3>

                                            <p className="text-sm text-gray-500">
                                                User #{index + 1}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                            {data.role?.role}
                                        </span>
                                    </div>

                                    <div className="mt-4 space-y-3">
                                        <div>
                                            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                Email
                                            </p>

                                            <p className="text-sm text-gray-700 break-all">
                                                {data.email}
                                            </p>
                                        </div>

                                        <button className="w-full rounded-xl border border-gray-200 py-3 font-medium text-gray-700 hover:bg-gray-100 transition-all">
                                            View User
                                        </button>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Users