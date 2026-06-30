import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputField from '../components/InputField'
import SocialButtons from '../components/SocialButtons'
import '../css-styling/LoginPage.css'

const LoginPage = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)


  // Handlers
  const handleChange = (e) => {
    //destructuting (email)
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Logo */}
        <div className="login-logo">
          <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">Sign in to your account</p>

        {/* Form */}
        <form className="login-form" onSubmit={(e) => handleSubmit(e, navigate, formData, setErrors, setIsLoading)}>
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
            autoComplete="email"
            icon={<EmailIcon />}
          />

          <InputField
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="••••••••"
            autoComplete="current-password"
            icon={<LockIcon />}
            showToggle
            onToggle={() => setShowPassword(!showPassword)}
            showPassword={showPassword}
          />

          {/* Remember me & Forgot password */}
          <div className="login-options">
            <label className="checkbox-wrapper">
              <input type="checkbox" className="checkbox" />
              <span className="checkbox-label">Remember me</span>
            </label>
            <a href="#" className="forgot-link">Forgot password?</a>
          </div>

          {/* Submit button */}
          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span>Or continue with</span>
        </div>

        {/* Social buttons */}
        <SocialButtons onLogin={handleSocialLogin} />

        {/* Sign up link */}
        <p className="signup-text">
          Don't have an account? <a href="#" className="signup-link">Sign up</a>
        </p>
      </div>
    </div>
  )
}

// Icons
const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)



const validateEmail = (email) => {
  if (!email) return 'Email field is empty'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Invalid email format (use @---.com)'
  return ''
}

const validatePassword = (password) => {
  if (!password) return 'Password field cannot be empty'
  if (password.length < 8) return 'At least 8 characters'
  if (!/[A-Z]/.test(password)) return 'One uppercase letter'
  if (!/[0-9]/.test(password)) return 'One number'
  if (!/[!@#$%^&*]/.test(password)) return 'One special character (!@#$%^&*)'
  return ''
}

const handleSubmit = async (e, navigate, formData, setErrors, setIsLoading) => {
  e.preventDefault()
  const emailError = validateEmail(formData.email)
  const passwordError = validatePassword(formData.password)
  
  setErrors({ email: emailError, password: passwordError })
  
  if (!emailError && !passwordError) {
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 1000)) // Simulate API call
    setIsLoading(false)
    navigate('/welcome')
  }
}

const handleSocialLogin = (provider) => {
  window.location.href = provider === 'google' 
    ? 'https://accounts.google.com' 
    : 'https://www.facebook.com/login'
}

export default LoginPage