import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../../../services/api'
import useForm from '../../../hooks/useForm'
import Toast from '../../../component/Toast/Toast'
import Dropdown from '../../../component/Form/Dropdown'
import DefaultButton from '../../../component/Buttons/DefaultButton'

const VIewUser = () => {
    const { id } = useParams()
    const token = localStorage.getItem('token')
    const [user, setUser] = useState()
    const [statusLoading, setStatusLoading] = useState(false)
    const [roleLoading, setRoleLoading] = useState(false)
    const [toast, setToast] = useState(false)

    useEffect(() => {
        const fetchuserbyid = async () => {
            const res = await API.get(`user/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            if (res.data.success === true) {
                setUser(res.data.result)
            }
        }
        if (token) fetchuserbyid()

    }, [token, id])

    const { values, handleChange } = useForm({ account_stats: '' })

    const payload = {
        status: values.account_stats === "true"
    }

    const headleUpdateAccountStatus = async (e) => {
        e.preventDefault()
        setStatusLoading(true)

        try {
            const res = await API.patch(`user/update-account-status/${id}`, payload, {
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
            setStatusLoading(false)
        }

    }

    const [roles, setRoles] = useState([])

    useEffect(() => {
        const fetchroles = async () => {
            const res = await API.get('user/roles', {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            if (res.data.success === true) {
                setRoles(res.data.result)
            }
        }

        if (token) fetchroles()
    }, [token])

    const { values: Accountvalues, handleChange: AccounthandleChange } = useForm({ role: '' });

    const headleUpdateAccountType = async (e) => {
        e.preventDefault()
        setRoleLoading(true)

        try {
            const res = await API.patch(`user/update-user-role/${id}`, Accountvalues, {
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
            setRoleLoading(false)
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
                <div className="md:w-1/2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-5">
                        <h2 className="text-2xl font-bold text-white">
                            User Details
                        </h2>
                        <p className="text-indigo-100 text-sm mt-1">
                            Account Information
                        </p>
                    </div>

                    <div className="p-6 space-y-6">

                        <div className="border-b border-gray-100 pb-4">
                            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">
                                Email Address
                            </p>
                            <p className="text-gray-900 text-lg font-semibold break-all">
                                {user?.email}
                            </p>
                        </div>

                        <div className="border-b border-gray-100 pb-4">
                            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">
                                Role
                            </p>
                            <span className="inline-flex px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
                                {user?.role?.role}
                            </span>
                        </div>

                        <div className="border-b border-gray-100 pb-4">
                            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">
                                Account Status
                            </p>
                            <span className={`inline-flex px-4 py-1.5 rounded-full ${user?.account_stats ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}  text-sm font-semibold`}>
                                {user?.account_stats ? "Active" : "Deactive"}
                            </span>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1">
                                Last Login
                            </p>
                            <p className="text-gray-800 font-medium">
                                {user?.last_login
                                    ? new Date(user.last_login).toLocaleString()
                                    : '-'}
                            </p>
                        </div>

                    </div>
                </div>
                <div className="md:w-1/2 bg-white p-4 md:ml-4 rounded-lg md:mt-0 mt-4 p-4">
                    {
                        user?.role?.role === "super_admin" ?
                            <div className="">
                                Super Admin Account Cannot be Updated
                            </div>
                            :
                            <div className="p-4">
                                <h1 className="text-xl font-bold text-gray-500 mb-4">Update Account Status</h1>
                                <form onSubmit={headleUpdateAccountStatus} method="post">
                                    <div className="">
                                        <Dropdown
                                            label="Select Account Status :"
                                            name="account_stats"
                                            required
                                            onChange={handleChange}
                                            options={[
                                                { label: "Active", value: true },
                                                { label: "Deactive", value: false }
                                            ]}
                                        />
                                    </div>

                                    <div className="">
                                        <DefaultButton
                                            type='submit'
                                            label={statusLoading ? 'Updating...' : 'Update User Account Status'}
                                        />
                                    </div>
                                </form>

                                <div className="mt-4">
                                    <form onSubmit={headleUpdateAccountType} method="post">
                                        <Dropdown
                                            label="Select Role :"
                                            name="role"
                                            required
                                            onChange={AccounthandleChange}
                                            options={roles.map(role => ({
                                                label: role.role,
                                                value: role.role
                                            }))}
                                        />

                                        <div className="">
                                            <DefaultButton
                                                type='submit'
                                                label={roleLoading ? 'Updating Account type...' : 'Update Account Type'}
                                            />
                                        </div>
                                    </form>
                                </div>
                            </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default VIewUser