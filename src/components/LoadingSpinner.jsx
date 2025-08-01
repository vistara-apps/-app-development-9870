import React from 'react'
import { Crown, Sword } from 'lucide-react'
import { clsx } from 'clsx'

const LoadingSpinner = ({ 
  size = 'md', 
  message = 'Loading...', 
  variant = 'ring',
  className 
}) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24'
  }

  const messageSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  if (variant === 'ring') {
    return (
      <div className={clsx('flex flex-col items-center space-y-4', className)}>
        <div className="relative">
          <div className={clsx(
            'border-4 border-ring-gold border-t-transparent rounded-full animate-spin',
            sizes[size]
          )} />
          <Crown className={clsx(
            'absolute inset-0 m-auto text-ring-gold animate-ring-pulse',
            size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-8 h-8' : 'w-12 h-12'
          )} />
        </div>
        {message && (
          <p className={clsx('text-middle-earth-300 animate-pulse', messageSizes[size])}>
            {message}
          </p>
        )}
      </div>
    )
  }

  if (variant === 'sword') {
    return (
      <div className={clsx('flex flex-col items-center space-y-4', className)}>
        <div className="relative">
          <Sword className={clsx(
            'text-ring-gold animate-bounce',
            size === 'sm' ? 'w-8 h-8' : size === 'md' ? 'w-16 h-16' : 'w-24 h-24'
          )} />
        </div>
        {message && (
          <p className={clsx('text-middle-earth-300 animate-pulse', messageSizes[size])}>
            {message}
          </p>
        )}
      </div>
    )
  }

  if (variant === 'dots') {
    return (
      <div className={clsx('flex flex-col items-center space-y-4', className)}>
        <div className="flex space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={clsx(
                'bg-ring-gold rounded-full animate-bounce',
                size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : 'w-4 h-4'
              )}
              style={{
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
        {message && (
          <p className={clsx('text-middle-earth-300', messageSizes[size])}>
            {message}
          </p>
        )}
      </div>
    )
  }

  // Default spinner
  return (
    <div className={clsx('flex flex-col items-center space-y-4', className)}>
      <div className={clsx(
        'border-4 border-ring-gold border-t-transparent rounded-full animate-spin',
        sizes[size]
      )} />
      {message && (
        <p className={clsx('text-middle-earth-300', messageSizes[size])}>
          {message}
        </p>
      )}
    </div>
  )
}

export default LoadingSpinner
