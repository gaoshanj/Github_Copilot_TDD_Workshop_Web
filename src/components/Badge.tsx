import React from 'react'

interface BadgeProps {
  variant?: 'success' | 'warning' | 'danger' | 'info'
  children: React.ReactNode
}

export const Badge: React.FC<BadgeProps> = ({ variant = 'info', children }) => {
  const colors = {
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    danger: 'bg-danger/10 text-danger',
    info: 'bg-blue-100 text-blue-800',
  }

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[variant]}`}>
      {children}
    </span>
  )
}
