import React from 'react'
import { clsx } from 'clsx'

const Card = React.forwardRef(({ 
  children, 
  variant = 'default',
  className,
  onClick,
  ...props 
}, ref) => {
  const variants = {
    default: 'card',
    hover: 'card-hover',
    interactive: 'card-interactive'
  }

  const classes = clsx(
    variants[variant],
    className
  )

  const Component = onClick ? 'button' : 'div'

  return (
    <Component
      ref={ref}
      className={classes}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {children}
    </Component>
  )
})

Card.displayName = 'Card'

// Card sub-components for better composition
const CardHeader = ({ children, className, ...props }) => (
  <div className={clsx('p-6 pb-4', className)} {...props}>
    {children}
  </div>
)

const CardContent = ({ children, className, ...props }) => (
  <div className={clsx('px-6 pb-6', className)} {...props}>
    {children}
  </div>
)

const CardFooter = ({ children, className, ...props }) => (
  <div className={clsx('px-6 py-4 border-t border-middle-earth-600', className)} {...props}>
    {children}
  </div>
)

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter

export default Card
