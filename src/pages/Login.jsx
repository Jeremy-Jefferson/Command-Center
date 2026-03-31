import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui'
import Icon from '../components/ui/Icon'
import { useAuthStore } from '../stores/useAuthStore'
import { showToast } from '../utils/showToast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const { login, isLoading, error, clearError } = useAuthStore()

  const validateForm = () => {
    const newErrors = {}
    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()

    if (!validateForm()) return

    const result = await login(email, password)
    if (result.success) {
      showToast({
        type: 'success',
        title: 'Welcome back!',
        message: 'You have successfully logged in.',
      })
      navigate('/')
    } else {
      showToast({
        type: 'error',
        title: 'Login failed',
        message: result.error || 'Invalid credentials',
      })
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-primary p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-primary to-accent-hover shadow-lg">
            <Icon name="lightning" size="xl" className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Command Center</h1>
          <p className="mt-2 text-sm text-text-secondary">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-primary">
                Email
              </label>
              <div className="relative">
                <Icon
                  name="mail"
                  size="sm"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@company.com"
                  className={`w-full rounded-lg border bg-bg-tertiary py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent-primary/20 ${
                    errors.email ? 'border-status-error' : 'border-border-subtle focus:border-accent-primary'
                  }`}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-xs text-status-error">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-text-primary">
                Password
              </label>
              <div className="relative">
                <Icon
                  name="lock"
                  size="sm"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border bg-bg-tertiary py-2.5 pl-10 pr-10 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-accent-primary/20 ${
                    errors.password ? 'border-status-error' : 'border-border-subtle focus:border-accent-primary'
                  }`}
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <Icon name={showPassword ? 'eyeOff' : 'eye'} size="sm" />
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="mt-1.5 text-xs text-status-error">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-status-error/10 border border-status-error/20 p-3">
                <p className="text-sm text-status-error">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Icon name="refresh" size="sm" className="mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 rounded-lg bg-bg-tertiary/50 p-4">
            <p className="mb-2 text-xs font-medium text-text-muted uppercase tracking-wider">
              Demo Credentials
            </p>
            <div className="space-y-1 text-xs text-text-secondary">
              <p>
                <span className="font-medium">Email:</span> john@company.com
              </p>
              <p>
                <span className="font-medium">Password:</span> password
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-text-muted">
          By signing in, you agree to our{' '}
          <a href="#" className="text-accent-primary hover:text-accent-hover">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-accent-primary hover:text-accent-hover">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  )
}
