
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '../../../utils/supabase/client'
import { Button } from '../../ui/Button'
import { Input } from '../../ui/Input'
import { Mail, Lock, Loader2, ArrowRight, User, Briefcase } from 'lucide-react'
import Link from 'next/link'

interface AuthFormProps {
    type: 'login' | 'signup'
}

export default function AuthForm({ type }: AuthFormProps) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [profession, setProfession] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()
    const inputClassName = "h-11 pl-10 border border-gray-300 rounded-md bg-gray-50 text-gray-900 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500"

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (type === 'signup') {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${location.origin}/auth/callback`,
                        data: { first_name: firstName, last_name: lastName, profession },
                    },
                })
                if (error) {
                    const msg = error.message.toLowerCase()
                    if (msg.includes('invalid login credentials') || msg.includes('already registered') || error.status === 400) {
                        setError('An account with this email already exists. Please log in instead.')
                    } else {
                        setError(error.message)
                    }
                    return
                }

                if (data.session) {
                    router.push('/')
                    router.refresh()
                } else {
                    setSuccessMessage('Account created! Check your email and click the confirmation link to activate your account.')
                }
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })
                if (error) {
                    setError('Invalid email or password. Please try again.')
                    return
                }
                router.push('/')
                router.refresh()
            }
        } catch (err: any) {
            setError('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-[440px] p-6 sm:p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl shadow-xl">
            <div className="text-center mb-6 sm:mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    {type === 'login' ? 'Welcome Back' : 'Create Account'}
                </h1>
                <p className="text-white/60 text-sm">
                    {type === 'login'
                        ? 'Enter your credentials to access your research.'
                        : 'Join the next generation of autonomous research.'}
                </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
                <div className="space-y-4">
                    {type === 'signup' && (
                        <>
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label htmlFor="firstName" className="mb-2 block text-sm font-medium text-white/70">First Name</label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <Input
                                            id="firstName"
                                            type="text"
                                            autoComplete="given-name"
                                            placeholder="First name"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            className={inputClassName}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <label htmlFor="lastName" className="mb-2 block text-sm font-medium text-white/70">Last Name</label>
                                    <div className="relative">
                                        <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                        <Input
                                            id="lastName"
                                            type="text"
                                            autoComplete="family-name"
                                            placeholder="Last name"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            className={inputClassName}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="profession" className="mb-2 block text-sm font-medium text-white/70">Profession</label>
                                <div className="relative">
                                    <Briefcase className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <Input
                                        id="profession"
                                        type="text"
                                        autoComplete="organization-title"
                                        placeholder="e.g. Software Engineer, Researcher"
                                        value={profession}
                                        onChange={(e) => setProfession(e.target.value)}
                                        className={inputClassName}
                                        required
                                    />
                                </div>
                            </div>
                        </>
                    )}
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-white/70">
                            Email
                        </label>
                        <div className="relative">
                            <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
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
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label htmlFor="password" className="text-sm font-medium text-white/70">
                                Password
                            </label>
                            {type === 'login' && (
                                <Link
                                    href="/forgot-password"
                                    className="text-xs text-accent-primary hover:text-accent-primary/80 transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                id="password"
                                type="password"
                                autoComplete={type === 'login' ? 'current-password' : 'new-password'}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={inputClassName}
                                required
                            />
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        {error}
                    </div>
                )}

                {successMessage && (
                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {successMessage}
                    </div>
                )}

                <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent-primary hover:bg-accent-primary/90 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all hover:scale-[1.02]"
                    disabled={loading}
                >
                    {loading ? (
                        <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                        <span className="flex items-center gap-2">
                            {type === 'login' ? 'Sign In' : 'Get Started'}
                            <ArrowRight className="w-5 h-5" />
                        </span>
                    )}
                </Button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-sm text-white/40">
                    {type === 'login' ? "Don't have an account? " : "Already have an account? "}
                    <Link
                        href={type === 'login' ? '/signup' : '/login'}
                        className="text-accent-primary hover:text-accent-primary/80 font-medium transition-colors"
                    >
                        {type === 'login' ? 'Sign up' : 'Log in'}
                    </Link>
                </p>
            </div>
        </div>
    )
}
