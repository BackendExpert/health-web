import React, { useEffect, useState } from 'react'
import API from '../../../services/api'

const Roles = () => {
    const token = localStorage.getItem('token')
    const [roles, setRoles] = useState([])

    useEffect(() => {
        const fetchallroles = async () => {
            const res = await API.get('user/roles', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })

            if (res.data.success === true) {
                setRoles(res.data.result)
            }
        }
        if (token) fetchallroles()
    }, [token])
    return (
        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

            <div className="overflow-x-auto">

      

                <table className="hidden w-full md:table">
                    <thead>
                        <tr className="bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-gray-100">
                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                                #
                            </th>

                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                                Role
                            </th>

                            <th className="px-8 py-5 text-left text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                                Permissions
                            </th>

                        </tr>
                    </thead>

                    <tbody>
                        {roles.map((data, index) => (
                            <tr
                                key={index}
                                className="border-b border-gray-100 transition-all duration-300 hover:bg-gradient-to-r hover:from-indigo-50/50 hover:to-blue-50/30"
                            >
                                <td className="px-8 py-6">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700">
                                        {index + 1}
                                    </span>
                                </td>

                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-4">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-500 text-xl font-bold text-white shadow-lg shadow-indigo-200">
                                            {data.role?.charAt(0)?.toUpperCase()}
                                        </div>

                                        <div>
                                            <p className="text-[16px] font-bold tracking-wide text-slate-900">
                                                {data.role}
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500">
                                                System Role
                                            </p>
                                        </div>

                                    </div>
                                </td>

                                <td className="px-8 py-6">
                                    <div className="flex flex-wrap gap-2">

                                        {Array.isArray(data.permissions)
                                            ? data.permissions.map((permission, i) => (
                                                <span
                                                    key={i}
                                                    className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition-all hover:bg-indigo-100"
                                                >
                                                    {permission}
                                                </span>
                                            ))
                                            : (
                                                <span className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                                    {data.permissions}
                                                </span>
                                            )}

                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

   

                <div className="space-y-5 p-5 md:hidden">

                    {roles.map((data, index) => (
                        <div
                            key={index}
                            className="rounded-3xl border border-gray-100 bg-white p-5 shadow-lg shadow-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >

                            <div className="flex items-center gap-4">

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-blue-500 text-xl font-bold text-white shadow-lg shadow-indigo-200">
                                    {data.role?.charAt(0)?.toUpperCase()}
                                </div>

                                <div className="flex-1">

                                    <h3 className="text-lg font-bold text-slate-900">
                                        {data.role}
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Role #{index + 1}
                                    </p>

                                </div>

                            </div>

                            <div className="mt-6">

                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                                    Permissions
                                </p>

                                <div className="flex flex-wrap gap-2">

                                    {Array.isArray(data.permissions)
                                        ? data.permissions.map((permission, i) => (
                                            <span
                                                key={i}
                                                className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
                                            >
                                                {permission}
                                            </span>
                                        ))
                                        : (
                                            <span className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                                                {data.permissions}
                                            </span>
                                        )}

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    )
}

export default Roles