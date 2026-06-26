import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import API from '../../services/api'
import DefaultInput from '../../component/Form/DefaultInput'
import LoginButton from '../../component/Buttons/LoginButton'
import Toast from '../../component/Toast/Toast'

const Requestauth = () => {
    const { values, handleChange } = useForm({ email: '' })
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(null)

    const headleRequestAuth = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const res = await API.post('auth/request-link', {
                email: values.email
            })

            if (res.data.success) {
                setToast({
                    success: true,
                    message: res.data.message
                })
            } else {
                setToast({
                    success: false,
                    message:
                        res.data?.message ||
                        res.data?.error ||
                        "Request failed"
                })
            }
        } catch (err) {
            setToast({
                success: false,
                message:
                    err.response?.data?.message ||
                    "Server error. Try again."
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-4">

            {toast && (
                <div className="fixed top-6 right-6 z-50">
                    <Toast
                        success={toast.success}
                        message={toast.message}
                        onClose={() => setToast(null)}
                    />
                </div>
            )}

            <div className="w-full max-w-md">

                <div className="bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden">

                    <div className="h-2 bg-gradient-to-r from-sky-500 via-blue-500 to-emerald-500" />

                    <div className="p-8">

                        <div className="text-center mb-8">

                            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-400 flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-xl">HC</span>
                            </div>

                            <h1 className="mt-4 text-2xl font-bold text-slate-800">
                                Healthcare Authentication System
                            </h1>

                            <p className="text-sm text-slate-500 mt-1">
                                Secure email-based access verification portal
                            </p>

                            <div className="mt-4 flex justify-center">
                                <div className="text-xs px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-500">
                                    Hospital System • Authorized Users Only
                                </div>
                            </div>

                        </div>

                        <form onSubmit={headleRequestAuth} className="space-y-5">

                            <div className="relative">
                                <DefaultInput
                                    label={"Email Address"}
                                    type="email"
                                    name={'email'}
                                    value={values.email}
                                    placeholder="username@example.com"
                                    required
                                    onChange={handleChange}
                                />
                                <div className="text-[11px] text-slate-400 mt-1">
                                    We will send a secure authentication link to this email
                                </div>
                            </div>

                            <LoginButton
                                type="submit"
                                disabled={loading}
                                label={loading ? "Generating secure link..." : "Request Authentication Link"}
                            />

                        </form>

                        <div className="mt-6 grid grid-cols-2 gap-3 text-center text-[11px] text-slate-500">

                            <div className="p-2 rounded-lg bg-sky-50 border border-sky-100">
                                Encrypted Delivery
                            </div>

                            <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-100">
                                Time-limited Access
                            </div>

                        </div>

                        <div className="mt-6 text-center text-[11px] text-slate-400">
                            All authentication requests are logged for hospital security compliance
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default Requestauth