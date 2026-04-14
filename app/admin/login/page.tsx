'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Lock, User, ArrowLeft, Sparkles } from 'lucide-react'
import { login, isAuthenticated } from '@/lib/auth'
import { useStore } from '@/store/useStore'

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { setAuthenticated, setCurrentUser } = useStore()

  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/admin')
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate network delay for security
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (login(username, password)) {
      setAuthenticated(true)
      setCurrentUser(username)
      router.push('/admin')
    } else {
      setError('Invalid credentials. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-cyan/15 rounded-full blur-[100px] animate-blob" style={{ animationDelay: '-5s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="glass p-10 relative">
          {/* Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo to-cyan rounded-[20px] opacity-20 blur-sm" />
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo/30 to-cyan/20 border border-indigo/30 mb-6"
              >
                <Lock className="w-8 h-8 text-cyan" />
              </motion.div>
              
              <h1 className="font-syne text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan" />
                Vault Access
                <Sparkles className="w-5 h-5 text-cyan" />
              </h1>
              <p className="text-muted text-sm">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-muted mb-2 uppercase tracking-wider">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="input-glass pl-12"
                    placeholder="Enter username"
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-muted mb-2 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-glass pl-12"
                    placeholder="Enter password"
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center"
                >
                  {error}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Enter Vault'
                )}
              </button>
            </form>

            <button
              onClick={() => router.push('/')}
              className="w-full mt-6 text-muted text-sm hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </div>

        <p className="text-center text-muted/50 text-xs mt-6">
          Protected by advanced encryption
        </p>
      </motion.div>
    </div>
  )
}
