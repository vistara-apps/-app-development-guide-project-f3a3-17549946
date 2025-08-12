
'use client'

import { useState } from 'react'
import { X, Upload, TrendingUp } from 'lucide-react'

interface CreateCommunityModalProps {
  onClose: () => void
}

export function CreateCommunityModal({ onClose }: CreateCommunityModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    tokenSymbol: '',
    initialPrice: '0.01',
    revenueShare: '5',
    maxKeys: '1000'
  })

  const [step, setStep] = useState(1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      // Handle final submission
      console.log('Creating community:', formData)
      onClose()
    }
  }

  const renderStep1 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Community Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full input-field"
          placeholder="Enter community name"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full input-field h-24 resize-none"
          placeholder="Describe what members will get access to..."
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Token Symbol
        </label>
        <input
          type="text"
          value={formData.tokenSymbol}
          onChange={(e) => setFormData({ ...formData, tokenSymbol: e.target.value.toUpperCase() })}
          className="w-full input-field"
          placeholder="e.g. ALPHA"
          maxLength={6}
          required
        />
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Initial Key Price (ETH)
        </label>
        <input
          type="number"
          step="0.001"
          min="0.001"
          value={formData.initialPrice}
          onChange={(e) => setFormData({ ...formData, initialPrice: e.target.value })}
          className="w-full input-field"
          required
        />
        <p className="text-xs text-muted mt-1">
          Starting price for the first access key
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Revenue Share (%)
        </label>
        <input
          type="number"
          min="1"
          max="20"
          value={formData.revenueShare}
          onChange={(e) => setFormData({ ...formData, revenueShare: e.target.value })}
          className="w-full input-field"
          required
        />
        <p className="text-xs text-muted mt-1">
          Percentage of new key sales shared with existing holders
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-text mb-2">
          Maximum Keys
        </label>
        <input
          type="number"
          min="10"
          value={formData.maxKeys}
          onChange={(e) => setFormData({ ...formData, maxKeys: e.target.value })}
          className="w-full input-field"
          required
        />
        <p className="text-xs text-muted mt-1">
          Total number of access keys that can be minted
        </p>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="card bg-primary/5 border-primary/20">
        <h3 className="font-semibold text-text mb-3">Community Preview</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Name:</span>
            <span className="text-text font-semibold">{formData.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Token:</span>
            <span className="text-text font-semibold">{formData.tokenSymbol}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Initial Price:</span>
            <span className="text-text font-semibold">{formData.initialPrice} ETH</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Revenue Share:</span>
            <span className="text-text font-semibold">{formData.revenueShare}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Max Keys:</span>
            <span className="text-text font-semibold">{formData.maxKeys}</span>
          </div>
        </div>
      </div>

      <div className="bg-accent/10 border border-accent/20 rounded-md p-4">
        <div className="flex items-center gap-2 text-accent mb-2">
          <TrendingUp className="w-4 h-4" />
          <span className="font-semibold">Estimated Gas Fee</span>
        </div>
        <p className="text-sm text-muted">
          ~0.003 ETH to deploy your community contract
        </p>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-text/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-heading text-text">
              Create Community
            </h2>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-6">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step >= stepNum 
                    ? 'bg-primary text-white' 
                    : 'bg-border text-muted'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-8 h-0.5 mx-2 ${
                    step > stepNum ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                className="btn-primary flex-1"
                disabled={!formData.name || !formData.description || !formData.tokenSymbol}
              >
                {step === 3 ? 'Create Community' : 'Next'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
