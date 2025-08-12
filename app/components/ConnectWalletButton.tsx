
'use client'

import { Wallet } from 'lucide-react'

interface ConnectWalletButtonProps {
  variant: 'default'
  onConnect?: () => void
}

export function ConnectWalletButton({ variant, onConnect }: ConnectWalletButtonProps) {
  const handleConnect = () => {
    // Simulate wallet connection
    setTimeout(() => {
      onConnect?.()
    }, 1000)
  }
  
  return (
    <button
      onClick={handleConnect}
      className="btn-primary flex items-center space-x-2 animate-bounce-subtle"
    >
      <Wallet size={16} />
      <span>Connect Wallet</span>
    </button>
  )
}
