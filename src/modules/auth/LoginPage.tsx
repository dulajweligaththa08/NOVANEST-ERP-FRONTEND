import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { Loader2, LogIn, AlertCircle } from 'lucide-react'
import { login }          from '@/services/api/auth'
import { useAuthStore }   from '@/stores/authStore'

export function LoginPage() {
  const navigate     = useNavigate()
  const setAuth      = useAuthStore(s => s.setAuth)
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  const mutation = useMutation({
    mutationFn: () => login(email, password),
    onSuccess: ({ accessToken, user }) => {
      setAuth(user, accessToken)
      navigate('/', { replace: true })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    mutation.mutate()
  }

  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src="/logo.png" alt="NovaNest Properties" className="h-16 w-auto object-contain" />
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-8">
          <h1 className="text-xl font-bold text-slate-800 mb-1">Sign in</h1>
          <p className="text-sm text-slate-500 mb-6">NovaNest ERP Platform</p>

          {mutation.isError && (
            <div className="flex items-center gap-2 px-4 py-3 mb-5 bg-red-50 border border-red-200
                            rounded-lg text-sm text-red-700">
              <AlertCircle size={15} className="shrink-0" />
              {(mutation.error as Error).message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
              <input
                type="email"
                required
                autoFocus
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@novanest.lk"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700
                         text-white font-medium py-2.5 rounded-lg text-sm transition-colors
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {mutation.isPending
                ? <><Loader2 size={15} className="animate-spin" /> Signing in…</>
                : <><LogIn size={15} /> Sign in</>
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
