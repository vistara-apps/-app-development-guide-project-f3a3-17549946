'use client'

import { Users, TrendingUp, DollarSign } from 'lucide-react'

interface Community {
  id: string
  name: string
  description: string
  creatorAddress: string
  tokenSymbol: string
  currentPrice: number
  totalKeys: number
  members: number
  revenue24h: number
  image?: string
}

interface CommunityCardProps {
  community: Community
  onClick: () => void
  variant: 'preview' | 'active'
}

export function CommunityCard({ community, onClick, variant }: CommunityCardProps) {
  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const cardClasses = variant === 'active' 
    ? 'card border-primary bg-primary/5 cursor-pointer hover:bg-primary/10' 
    : 'card cursor-pointer hover:shadow-modal'

  return (
    <div className={cardClasses} onClick={onClick}>
      {/* Community Image/Avatar */}
      <div className="w-full h-24 sm:h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-md mb-3 sm:mb-4 flex items-center justify-center">
        <div className="text-xl sm:text-2xl font-bold text-primary">
          {community.tokenSymbol}
        </div>
      </div>

      {/* Community Info */}
      <div className="space-y-2 sm:space-y-3">
        <div>
          <h3 className="font-semibold text-text mb-1">{community.name}</h3>
          <p className="text-xs sm:text-sm text-muted line-clamp-2">{community.description}</p>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <span className="text-muted">Creator:</span>
          <span className="font-mono text-text">{formatAddress(community.creatorAddress)}</span>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 sm:pt-3 border-t border-border">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-primary mb-1">
              <DollarSign className="w-3 h-3" />
              <span className="text-xs sm:text-sm font-semibold">{community.currentPrice} ETH</span>
            </div>
            <span className="text-[10px] sm:text-xs text-muted">Key Price</span>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-text mb-1">
              <Users className="w-3 h-3" />
              <span className="text-xs sm:text-sm font-semibold">{community.members}</span>
            </div>
            <span className="text-[10px] sm:text-xs text-muted">Members</span>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-accent mb-1">
              <TrendingUp className="w-3 h-3" />
              <span className="text-xs sm:text-sm font-semibold">{community.revenue24h}</span>
            </div>
            <span className="text-[10px] sm:text-xs text-muted">24h Rev</span>
          </div>
        </div>
      </div>
    </div>
  )
}
