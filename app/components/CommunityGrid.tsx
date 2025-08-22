'use client'

import { useState, useEffect } from 'react'
import { CommunityCard } from './CommunityCard'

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

interface CommunityGridProps {
  onSelectCommunity: (community: Community) => void
}

export function CommunityGrid({ onSelectCommunity }: CommunityGridProps) {
  const [communities, setCommunities] = useState<Community[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - in real app, fetch from API
    const mockCommunities: Community[] = [
      {
        id: '1',
        name: 'Creator Alpha',
        description: 'Exclusive trading signals and market insights from top DeFi researchers.',
        creatorAddress: '0x1234...5678',
        tokenSymbol: 'ALPHA',
        currentPrice: 0.08,
        totalKeys: 150,
        members: 89,
        revenue24h: 2.4,
        image: '/creator-alpha.png'
      },
      {
        id: '2',
        name: 'Art Collective',
        description: 'Behind-the-scenes access to NFT creation process and exclusive drops.',
        creatorAddress: '0xabcd...ef90',
        tokenSymbol: 'ART',
        currentPrice: 0.12,
        totalKeys: 200,
        members: 156,
        revenue24h: 4.8,
        image: '/art-collective.png'
      },
      {
        id: '3',
        name: 'Dev Academy',
        description: 'Learn smart contract development with hands-on projects and mentorship.',
        creatorAddress: '0x9876...5432',
        tokenSymbol: 'DEV',
        currentPrice: 0.05,
        totalKeys: 75,
        members: 42,
        revenue24h: 1.2,
        image: '/dev-academy.png'
      },
      {
        id: '4',
        name: 'Fitness DAO',
        description: 'Community-driven fitness challenges with token rewards and exclusive content.',
        creatorAddress: '0xdef0...1234',
        tokenSymbol: 'FIT',
        currentPrice: 0.15,
        totalKeys: 300,
        members: 234,
        revenue24h: 6.7,
        image: '/fitness-dao.png'
      }
    ]

    setTimeout(() => {
      setCommunities(mockCommunities)
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-24 sm:h-32 bg-border rounded-md mb-4"></div>
            <div className="h-4 bg-border rounded mb-2"></div>
            <div className="h-3 bg-border rounded mb-4"></div>
            <div className="flex justify-between">
              <div className="h-3 bg-border rounded w-20"></div>
              <div className="h-3 bg-border rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-text">Featured Communities</h2>
        <div className="w-full sm:w-auto">
          <select className="input-field text-sm w-full sm:w-auto">
            <option>Most Popular</option>
            <option>Newest</option>
            <option>Highest Revenue</option>
            <option>Lowest Price</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {communities.map((community) => (
          <CommunityCard
            key={community.id}
            community={community}
            onClick={() => onSelectCommunity(community)}
            variant="preview"
          />
        ))}
      </div>
    </div>
  )
}
