'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../utils/supabase/client'
import { Lock, Loader2, FileText } from 'lucide-react'

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        if (password !== confirm) {
            setError('Passwords do not match.')
            return
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters.')
            return
        }

        setLoading(true)
        const { error } = await supabase.auth.updateUser({ password })
        setLoading(false)

        if (error) {
            setError(error.message)
        } else {
            setSuccess(true)
            setTimeout(() => router.push('/login'), 2500)
        }
    }

    const inputClassName = "w-full h-11 pl-10 pr-4 border border-white/10 rounded-md bg-white/5 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"

    return (
        <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center px-4">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-primary/5 blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/5 blur-[120px]" />

            <div className="relative z-10 w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="flex items-center gap-3 mb-8 justify-center">
                    <div className="bg-accent-primary/10 p-3 rounded-xl border border-accent-primary/20">
                        <FileText className="w-8 h-8 text-accent-primary" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">MAARS Enterprise</span>
                </div>

                <div className="p-6 sm:p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl shadow-xl">
                    <div className="text-center mb-6">
                        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Reset Password</h1>
                        <p className="text-white/60 text-sm">Enter your new password below.</p>
                    </div>

                    {success ? (
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                            Password updated! Redirecting to login...
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="password" className="mb-2 block text-sm font-medium text-white/70">
                                    New Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
                                    <input
                                        id="password"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="New password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={inputClassName}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="confirm" className="mb-2 block text-sm font-medium text-white/70">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
                                    <input
                                        id="confirm"
                                        type="password"
                                        autoComplete="new-password"
                                        placeholder="Confirm new password"
                                        value={confirm}
                                        onChange={(e) => setConfirm(e.target.value)}
                                        className={inputClassName}
                                        required
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-11 bg-accent-primary hover:bg-accent-primary/90 disabled:opacity-60 text-white font-medium rounded-md transition-all hover:scale-[1.02] flex items-center justify-center"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Update Password'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}
