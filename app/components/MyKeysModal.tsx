
'use client'

import { useState } from 'react'
import { X, Key, TrendingUp, DollarSign } from 'lucide-react'

interface AccessKey {
  id: string
  communityName: string
  tokenSymbol: string
  purchasePrice: number
  currentPrice: number
  purchaseDate: string
  revenueEarned: number
  isActive: boolean
}

interface MyKeysModalProps {
  keys: AccessKey[]
  onClose: () => void
}

export function MyKeysModal({ keys, onClose }: MyKeysModalProps) {
  const [activeTab, setActiveTab] = useState<'owned' | 'revenue'>('owned')

  // Mock data
  const mockKeys: AccessKey[] = [
    {
      id: '1',
      communityName: 'Creator Alpha',
      tokenSymbol: 'ALPHA',
      purchasePrice: 0.05,
      currentPrice: 0.08,
      purchaseDate: '2024-01-15',
      revenueEarned: 0.012,
      isActive: true
    },
    {
      id: '2',
      communityName: 'Art Collective',
      tokenSymbol: 'ART',
      purchasePrice: 0.10,
      currentPrice: 0.12,
      purchaseDate: '2024-01-20',
      revenueEarned: 0.008,
      isActive: true
    }
  ]

  const totalValue = mockKeys.reduce((acc, key) => acc + key.currentPrice, 0)
  const totalRevenue = mockKeys.reduce((acc, key) => acc + key.revenueEarned, 0)
  const totalPnL = mockKeys.reduce((acc, key) => acc + (key.currentPrice - key.purchasePrice), 0)

  return (
    <div className="fixed inset-0 bg-text/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-heading text-text">My Access Keys</h2>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Portfolio Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-3 bg-primary/5 rounded-md">
              <div className="text-sm text-muted mb-1">Total Value</div>
              <div className="font-semibold text-text">{totalValue.toFixed(3)} ETH</div>
            </div>
            <div className="text-center p-3 bg-accent/5 rounded-md">
              <div className="text-sm text-muted mb-1">Revenue Earned</div>
              <div className="font-semibold text-accent">{totalRevenue.toFixed(4)} ETH</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-md">
              <div className="text-sm text-muted mb-1">Total P&L</div>
              <div className={`font-semibold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(4)} ETH
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border mb-4">
            <button
              onClick={() => setActiveTab('owned')}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'owned'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-text'
              }`}
            >
              Owned Keys ({mockKeys.length})
            </button>
            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === 'revenue'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-text'
              }`}
            >
              Revenue History
            </button>
          </div>

          {/* Content */}
          {activeTab === 'owned' && (
            <div className="space-y-3">
              {mockKeys.length > 0 ? (
                mockKeys.map((key) => (
                  <div key={key.id} className="card border border-border p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-text">{key.communityName}</h3>
                        <span className="text-sm text-muted font-mono">{key.tokenSymbol}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-text">
                          {key.currentPrice} ETH
                        </div>
                        <div className={`text-xs ${
                          key.currentPrice >= key.purchasePrice ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {key.currentPrice >= key.purchasePrice ? '+' : ''}
                          {((key.currentPrice - key.purchasePrice) / key.purchasePrice * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted">Purchase Price:</span>
                        <div className="font-semibold">{key.purchasePrice} ETH</div>
                      </div>
                      <div>
                        <span className="text-muted">Revenue Earned:</span>
                        <div className="font-semibold text-accent">{key.revenueEarned} ETH</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <button className="btn-primary text-xs px-3 py-1 flex-1">
                        Sell Key
                      </button>
                      <button className="btn-secondary text-xs px-3 py-1 flex-1">
                        View Community
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Key className="w-12 h-12 text-muted mx-auto mb-3" />
                  <p className="text-muted">No access keys owned yet</p>
                  <button 
                    onClick={onClose}
                    className="btn-primary mt-3"
                  >
                    Explore Communities
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'revenue' && (
            <div className="space-y-3">
              {/* Revenue history would go here */}
              <div className="text-center py-8">
                <TrendingUp className="w-12 h-12 text-muted mx-auto mb-3" />
                <p className="text-muted">Revenue history will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
