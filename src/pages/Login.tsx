import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useAppStore } from '../store'

export const Login: React.FC = () => {
  const navigate = useNavigate()
  const login = useAppStore((state) => state.login)
  const [role, setRole] = useState('admin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username && password) {
      login({
        id: '1',
        name: username,
        email: username,
        role: role as 'admin' | 'operation_user' | 'operation_head',
      })
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container-low p-md">
      <main className="w-full max-w-[440px] flex flex-col gap-lg">
        {/* Branding */}
        <header className="flex flex-col items-center text-center gap-sm">
          <div className="flex items-center gap-xs justify-center">
            <Icon name="gavel" className="text-primary text-[32px]" fill />
            <h1 className="text-2xl font-bold text-primary tracking-tighter">ContractLens</h1>
          </div>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest">Enterprise Contract Intelligence</p>
        </header>

        {/* Form Card */}
        <section className="bg-surface-container-lowest border border-outline-variant rounded-lg p-xl shadow-sm">
          <div className="mb-lg">
            <h2 className="font-bold text-primary mb-xs">Welcome back</h2>
            <p className="text-sm text-on-surface-variant">Please enter your credentials to access the legal repository.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-md">
            {/* Role Selection */}
            <div className="space-y-xs">
              <label className="text-sm text-on-surface flex items-center gap-xs" htmlFor="role">
                <Icon name="account_tree" className="text-[16px]" />
                SYSTEM ROLE
              </label>
              <div className="relative">
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-base py-sm px-md appearance-none transition-all outline-none"
                >
                  <option value="admin">Admin</option>
                  <option value="operation_user">Operation User</option>
                  <option value="operation_head">Operation Head</option>
                </select>
                <div className="absolute right-md top-1/2 -translate-y-1/2 pointer-events-none">
                  <Icon name="expand_more" className="text-on-surface-variant" />
                </div>
              </div>
            </div>

            {/* Username */}
            <div className="space-y-xs">
              <label className="text-sm text-on-surface flex items-center gap-xs" htmlFor="username">
                <Icon name="person" className="text-[16px]" />
                USERNAME
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. j.doe@firm.com"
                className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-base py-sm px-md transition-all outline-none placeholder:text-outline"
              />
            </div>

            {/* Password */}
            <div className="space-y-xs">
              <div className="flex justify-between items-center">
                <label className="text-sm text-on-surface flex items-center gap-xs" htmlFor="password">
                  <Icon name="lock" className="text-[16px]" />
                  PASSWORD
                </label>
                <a className="text-sm text-primary hover:underline transition-all" href="#">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-container-low border-b-2 border-outline-variant focus:border-primary text-base py-sm px-md transition-all outline-none placeholder:text-outline"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="text-[20px]" />
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-sm pt-xs">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary-container"
              />
              <label className="text-sm text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
                Remember this device for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-primary text-on-primary text-sm py-md rounded-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-sm mt-lg font-medium"
            >
              <span>SECURE ACCESS</span>
              <Icon name="login" className="text-[18px]" />
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-md">
          <div className="flex items-center gap-lg opacity-60">
            <div className="flex items-center gap-xs">
              <Icon name="verified_user" className="text-[16px]" />
              <span className="text-xs">SOC2 COMPLIANT</span>
            </div>
            <div className="flex items-center gap-xs">
              <Icon name="encrypted" className="text-[16px]" />
              <span className="text-xs">AES-256 ENCRYPTION</span>
            </div>
          </div>
          <nav className="flex gap-md">
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">
              Terms of Service
            </a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">
              Support
            </a>
          </nav>
        </footer>
      </main>
    </div>
  )
}
