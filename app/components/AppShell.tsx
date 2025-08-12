
'use client'

import type { ReactNode } from 'react'

interface AppShellProps {
  children: ReactNode
  variant?: 'default'
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className={`app-shell app-shell--${variant}`}>
      {children}
    </div>
  )
}
