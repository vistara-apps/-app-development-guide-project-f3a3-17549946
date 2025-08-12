
'use client'

import { formatDistanceToNow } from 'date-fns'
import { ArrowUpRight, TrendingUp, Coins } from 'lucide-react'

interface KeyData {
  keyId: string
  communityName: string
  tokenSymbol: string
  purchasePrice: number
  currentPrice: number
  earnedRevenue: number
  mintTimestamp: string
}

interface KeyTokenProps {
  keyData: KeyData
  variant: 'owned' | 'available'
}

export function KeyToken({ keyData, variant }: KeyTokenProps) {
  const priceChange = keyData.currentPrice - keyData.purchasePrice
  const priceChangePercent = ((priceChange / keyData.purchasePrice) * 100).toFixed(1)
  const isPositive = priceChange >= 0
  
  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center text-white font-bold text-sm">
            {keyData.tokenSymbol.substring(0, 2)}
          </div>
          <div>
            <h3 className="font-semibold text-text">{keyData.communityName}</h3>
            <p className="text-sm text-muted">
              Owned for {formatDistanceToNow(new Date(keyData.mintTimestamp))}
            </p>
          </div>
        </div>
        
        <button className="p-2 text-muted hover:text-text hover:bg-bg rounded-md transition-colors">
          <ArrowUpRight size={16} />
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-xs text-muted mb-1">Purchase Price</div>
          <div className="font-semibold">{keyData.purchasePrice} ETH</div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-muted mb-1">Current Value</div>
          <div className="font-semibold">{keyData.currentPrice} ETH</div>
          <div className={`text-xs flex items-center justify-center space-x-1 ${
            isPositive ? 'text-green-600' : 'text-red-500'
          }`}>
            <TrendingUp size={10} className={isPositive ? '' : 'rotate-180'} />
            <span>{isPositive ? '+' : ''}{priceChangePercent}%</span>
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-muted mb-1">Revenue Earned</div>
          <div className="font-semibold text-accent">{keyData.earnedRevenue} ETH</div>
          <div className="text-xs text-muted flex items-center justify-center space-x-1">
            <Coins size={10} />
            <span>Claimable</span>
          </div>
        </div>
      </div>
      
      {variant === 'owned' && (
        <div className="flex space-x-2 mt-4 pt-4 border-t border-border">
          <button className="btn-secondary flex-1 text-sm">
            List for Sale
          </button>
          <button className="btn-primary flex-1 text-sm">
            Claim Revenue
          </button>
        </div>
      )}
    </div>
  )
}
