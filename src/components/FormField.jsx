import React from 'react'
import { clsx } from 'clsx'

const FormField = React.forwardRef(({ 
  label,
  error,
  success,
  required,
  helpText,
  className,
  children,
  id,
  ...props 
}, ref) => {
  const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className={clsx('space-y-2', className)}>
      {label && (
        <label htmlFor={fieldId} className="form-label">
          {label}
          {required && (
            <span className="text-red-400 ml-1" aria-label="required">*</span>
          )}
        </label>
      )}
      
      <div className="relative">
        {React.cloneElement(children, {
          id: fieldId,
          ref,
          'aria-invalid': error ? 'true' : 'false',
          'aria-describedby': clsx(
            error && `${fieldId}-error`,
            success && `${fieldId}-success`,
            helpText && `${fieldId}-help`
          ).trim() || undefined,
          ...props
        })}
      </div>

      {error && (
        <p id={`${fieldId}-error`} className="form-error" role="alert">
          {error}
        </p>
      )}

      {success && (
        <p id={`${fieldId}-success`} className="form-success">
          {success}
        </p>
      )}

      {helpText && !error && !success && (
        <p id={`${fieldId}-help`} className="text-sm text-middle-earth-400">
          {helpText}
        </p>
      )}
    </div>
  )
})

FormField.displayName = 'FormField'

// Input component
const Input = React.forwardRef(({ 
  type = 'text',
  className,
  ...props 
}, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={clsx('form-input', className)}
      {...props}
    />
  )
})

Input.displayName = 'Input'

// Select component
const Select = React.forwardRef(({ 
  children,
  className,
  placeholder,
  ...props 
}, ref) => {
  return (
    <select
      ref={ref}
      className={clsx('form-input', className)}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {children}
    </select>
  )
})

Select.displayName = 'Select'

// Textarea component
const Textarea = React.forwardRef(({ 
  className,
  rows = 4,
  ...props 
}, ref) => {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={clsx('form-input resize-vertical', className)}
      {...props}
    />
  )
})

Textarea.displayName = 'Textarea'

// Checkbox component
const Checkbox = React.forwardRef(({ 
  label,
  className,
  ...props 
}, ref) => {
  return (
    <label className={clsx('flex items-center space-x-3 cursor-pointer', className)}>
      <input
        ref={ref}
        type="checkbox"
        className="w-5 h-5 text-ring-gold bg-middle-earth-700 border-middle-earth-600 rounded focus:ring-ring-gold focus:ring-2 focus:ring-offset-0"
        {...props}
      />
      <span className="text-middle-earth-300 select-none">{label}</span>
    </label>
  )
})

Checkbox.displayName = 'Checkbox'

export { FormField, Input, Select, Textarea, Checkbox }
