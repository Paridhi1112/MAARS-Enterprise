'use client'

import { useState } from 'react'
import { createClient } from '../../utils/supabase/client'
import { Mail, Loader2, ArrowLeft, FileText } from 'lucide-react'
import Link from 'next/link'

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${location.origin}/auth/callback?next=/reset-password`,
        })

        setLoading(false)

        if (error) {
            setError(error.message)
        } else {
            setSuccess(true)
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
                        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Forgot Password</h1>
                        <p className="text-white/60 text-sm">
                            Enter your email and we'll send you a reset link.
                        </p>
                    </div>

                    {success ? (
                        <div className="space-y-4">
                            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                                Reset link sent! Check your email inbox.
                            </div>
                            <Link
                                href="/login"
                                className="flex items-center justify-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to login
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
                                    Email
                                </label>
                                <div className="relative">
                                    <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/30" />
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="Email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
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
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Link'}
                            </button>

                            <Link
                                href="/login"
                                className="flex items-center justify-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back to login
                            </Link>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}
