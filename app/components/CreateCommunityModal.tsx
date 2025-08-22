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
    <div className="space-y-3 sm:space-y-4">
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="community-name">
          Community Name
        </label>
        <input
          id="community-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full input-field text-sm"
          placeholder="Enter community name"
          required
          aria-required="true"
        />
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="community-description">
          Description
        </label>
        <textarea
          id="community-description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full input-field h-20 sm:h-24 resize-none text-sm"
          placeholder="Describe what members will get access to..."
          required
          aria-required="true"
        />
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="token-symbol">
          Token Symbol
        </label>
        <input
          id="token-symbol"
          type="text"
          value={formData.tokenSymbol}
          onChange={(e) => setFormData({ ...formData, tokenSymbol: e.target.value.toUpperCase() })}
          className="w-full input-field text-sm"
          placeholder="e.g. ALPHA"
          maxLength={6}
          required
          aria-required="true"
        />
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-3 sm:space-y-4">
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="initial-price">
          Initial Key Price (ETH)
        </label>
        <input
          id="initial-price"
          type="number"
          step="0.001"
          min="0.001"
          value={formData.initialPrice}
          onChange={(e) => setFormData({ ...formData, initialPrice: e.target.value })}
          className="w-full input-field text-sm"
          required
          aria-required="true"
        />
        <p className="text-[10px] sm:text-xs text-muted mt-1">
          Starting price for the first access key
        </p>
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="revenue-share">
          Revenue Share (%)
        </label>
        <input
          id="revenue-share"
          type="number"
          min="1"
          max="20"
          value={formData.revenueShare}
          onChange={(e) => setFormData({ ...formData, revenueShare: e.target.value })}
          className="w-full input-field text-sm"
          required
          aria-required="true"
        />
        <p className="text-[10px] sm:text-xs text-muted mt-1">
          Percentage of new key sales shared with existing holders
        </p>
      </div>

      <div>
        <label className="block text-xs sm:text-sm font-semibold text-text mb-1 sm:mb-2" htmlFor="max-keys">
          Maximum Keys
        </label>
        <input
          id="max-keys"
          type="number"
          min="10"
          value={formData.maxKeys}
          onChange={(e) => setFormData({ ...formData, maxKeys: e.target.value })}
          className="w-full input-field text-sm"
          required
          aria-required="true"
        />
        <p className="text-[10px] sm:text-xs text-muted mt-1">
          Total number of access keys that can be minted
        </p>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-3 sm:space-y-4">
      <div className="card bg-primary/5 border-primary/20 p-3 sm:p-4">
        <h3 className="font-semibold text-sm sm:text-base text-text mb-2 sm:mb-3">Community Preview</h3>
        <div className="space-y-2 text-xs sm:text-sm">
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

      <div className="bg-accent/10 border border-accent/20 rounded-md p-3 sm:p-4">
        <div className="flex items-center gap-2 text-accent mb-1 sm:mb-2">
          <TrendingUp className="w-4 h-4" />
          <span className="font-semibold text-xs sm:text-sm">Estimated Gas Fee</span>
        </div>
        <p className="text-[10px] sm:text-xs text-muted">
          ~0.003 ETH to deploy your community contract
        </p>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-text/50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-surface rounded-lg shadow-modal max-w-md w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-center mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-text">
              Create Community
            </h2>
            <button
              onClick={onClose}
              className="text-muted hover:text-text transition-colors p-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-4 sm:mb-6">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center">
                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold ${
                  step >= stepNum 
                    ? 'bg-primary text-white' 
                    : 'bg-border text-muted'
                }`}>
                  {stepNum}
                </div>
                {stepNum < 3 && (
                  <div className={`w-6 sm:w-8 h-0.5 mx-1 sm:mx-2 ${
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

            <div className="flex gap-2 sm:gap-3 mt-4 sm:mt-6">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-secondary flex-1 text-sm"
                  aria-label="Go back to previous step"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                className="btn-primary flex-1 text-sm"
                disabled={!formData.name || !formData.description || !formData.tokenSymbol}
                aria-label={step === 3 ? "Create community" : "Go to next step"}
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
