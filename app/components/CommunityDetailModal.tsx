'use client'

import { useState } from 'react'
import { X, Users, TrendingUp, DollarSign, Key, Info } from 'lucide-react'
import { BondingCurveChart } from './BondingCurveChart'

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
}

interface CommunityDetailModalProps {
  community: Community
  onClose: () => void
}

export function CommunityDetailModal({ community, onClose }: CommunityDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'chart' | 'members'>('overview')
  const [keysToBuy, setKeysToBuy] = useState(1)

  const calculatePrice = (keys: number) => {
    // Simple bonding curve simulation
    return community.currentPrice * keys * (1 + (keys - 1) * 0.1)
  }

  const totalCost = calculatePrice(keysToBuy)

  return (
    <div className="fixed inset-0 bg-text/50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start sm:items-center mb-4 sm:mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-text">{community.name}</h2>
              <p className="text-xs sm:text-sm text-muted">Token: {community.tokenSymbol}</p>
            </div>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors p-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
            <div className="text-center p-2 sm:p-3 bg-primary/5 rounded-md">
              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto mb-1" />
              <div className="text-xs sm:text-sm font-semibold text-text">{community.currentPrice} ETH</div>
              <div className="text-[10px] sm:text-xs text-muted">Current Price</div>
            </div>
            <div className="text-center p-2 sm:p-3 bg-surface border border-border rounded-md">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-text mx-auto mb-1" />
              <div className="text-xs sm:text-sm font-semibold text-text">{community.members}</div>
              <div className="text-[10px] sm:text-xs text-muted">Members</div>
            </div>
            <div className="text-center p-2 sm:p-3 bg-surface border border-border rounded-md">
              <Key className="w-4 h-4 sm:w-5 sm:h-5 text-text mx-auto mb-1" />
              <div className="text-xs sm:text-sm font-semibold text-text">{community.totalKeys}</div>
              <div className="text-[10px] sm:text-xs text-muted">Total Keys</div>
            </div>
            <div className="text-center p-2 sm:p-3 bg-accent/5 rounded-md">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-accent mx-auto mb-1" />
              <div className="text-xs sm:text-sm font-semibold text-text">{community.revenue24h}</div>
              <div className="text-[10px] sm:text-xs text-muted">24h Revenue</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border mb-4 overflow-x-auto">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'chart', label: 'Price Chart' },
              { key: 'members', label: 'Members' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted hover:text-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mb-4 sm:mb-6">
            {activeTab === 'overview' && (
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <h3 className="font-semibold text-text mb-1 sm:mb-2">About</h3>
                  <p className="text-sm text-muted">{community.description}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-text mb-1 sm:mb-2">Creator</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-2 sm:p-3 bg-surface border border-border rounded-md">
                    <span className="font-mono text-xs sm:text-sm text-text truncate">{community.creatorAddress}</span>
                    <button className="text-primary text-xs sm:text-sm font-semibold hover:text-primary/80 mt-1 sm:mt-0">
                      View Profile
                    </button>
                  </div>
                </div>

                <div className="bg-accent/10 border border-accent/20 rounded-md p-3 sm:p-4">
                  <div className="flex items-center gap-2 text-accent mb-1 sm:mb-2">
                    <Info className="w-4 h-4" />
                    <span className="font-semibold text-sm">Revenue Sharing</span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted">
                    Key holders earn 5% of all new key purchases in this community.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'chart' && (
              <div>
                <BondingCurveChart 
                  currentPrice={community.currentPrice}
                  totalKeys={community.totalKeys}
                />
              </div>
            )}

            {activeTab === 'members' && (
              <div className="text-center py-6 sm:py-8">
                <Users className="w-10 h-10 sm:w-12 sm:h-12 text-muted mx-auto mb-2 sm:mb-3" />
                <p className="text-sm text-muted">Member list coming soon</p>
              </div>
            )}
          </div>

          {/* Purchase Section */}
          <div className="card bg-primary/5 border-primary/20 p-3 sm:p-4">
            <h3 className="font-semibold text-text mb-3 sm:mb-4">Buy Access Key</h3>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="w-full sm:flex-1">
                <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2">
                  Number of Keys
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={keysToBuy}
                  onChange={(e) => setKeysToBuy(parseInt(e.target.value) || 1)}
                  className="w-full input-field text-sm"
                  aria-label="Number of keys to buy"
                />
              </div>
              <div className="w-full sm:flex-1">
                <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2">
                  Total Cost
                </label>
                <div className="input-field bg-border/50 text-sm">
                  {totalCost.toFixed(4)} ETH
                </div>
              </div>
            </div>

            <button className="w-full btn-primary text-sm" aria-label={`Buy ${keysToBuy} keys for ${totalCost.toFixed(4)} ETH`}>
              Buy {keysToBuy} Key{keysToBuy > 1 ? 's' : ''} for {totalCost.toFixed(4)} ETH
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
