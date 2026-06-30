import React from 'react'
import '../css-styling/InputField.css'

const InputField = ({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  placeholder,
  icon,
  showToggle = false,
  onToggle,
  showPassword = false,
  ...props 
}) => {
  return (
    <div className="input-field">
      <label className="input-label">{label}</label>
      <div className="input-wrapper">
        {icon && (
          <span className="input-icon">{icon}</span>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`input ${error ? 'input--error' : ''}`}
          {...props}
        />
        {showToggle && (
          <button
            type="button"
            onClick={onToggle}
            className="input-toggle"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            <EyeIcon show={showPassword} />
          </button>
        )}
      </div>
      {error && (
        <p className="input-error">
          <ErrorIcon />
          {error}
        </p>
      )}
    </div>
  )
}

// Icons
const EyeIcon = ({ show }) => (
  <svg className="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    {show ? (
      <path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    ) : (
      <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    )}
  </svg>
)

const ErrorIcon = () => (
  <svg className="error-icon" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
  </svg>
)

export default InputField