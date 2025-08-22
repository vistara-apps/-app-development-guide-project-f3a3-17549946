'use client'

import { useState } from 'react'
import { Key, Plus, Wallet, User, ExternalLink, Bookmark, X } from 'lucide-react'

interface HeaderProps {
  onCreateCommunity: () => void
  onViewMyKeys: () => void
  onAddFrame: () => void
  onViewProfile: () => void
  onOpenDocs: () => void
  isFrameAdded?: boolean
}

export function Header({ 
  onCreateCommunity, 
  onViewMyKeys, 
  onAddFrame, 
  onViewProfile,
  onOpenDocs,
  isFrameAdded 
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="py-4 sm:py-6 border-b border-border">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center">
            <Key className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-text">KeyChat</h1>
            <p className="text-xs sm:text-sm text-muted">Tokenized Communities</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          {!isFrameAdded && (
            <button
              onClick={onAddFrame}
              className="flex items-center gap-2 bg-accent text-text px-3 py-2 rounded-md text-sm font-semibold hover:bg-accent/90 transition-colors"
              aria-label="Save to Farcaster"
            >
              <Bookmark className="w-4 h-4" />
              <span>Save</span>
            </button>
          )}
          
          <button
            onClick={onViewMyKeys}
            className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
            aria-label="View my keys"
          >
            <Wallet className="w-4 h-4" />
            <span>Keys</span>
          </button>
          
          <button
            onClick={onViewProfile}
            className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
            aria-label="View profile"
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>
          
          <button
            onClick={onOpenDocs}
            className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
            aria-label="Open documentation"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Docs</span>
          </button>
          
          <button
            onClick={onCreateCommunity}
            className="flex items-center gap-2 btn-primary text-sm"
            aria-label="Create community"
          >
            <Plus className="w-4 h-4" />
            <span>Create</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          {!isFrameAdded && (
            <button
              onClick={onAddFrame}
              className="flex items-center justify-center w-8 h-8 bg-accent text-text rounded-md hover:bg-accent/90 transition-colors"
              aria-label="Save to Farcaster"
            >
              <Bookmark className="w-4 h-4" />
            </button>
          )}
          
          <button
            onClick={onCreateCommunity}
            className="flex items-center gap-1 btn-primary text-xs px-2 py-1.5"
            aria-label="Create community"
          >
            <Plus className="w-3 h-3" />
            <span>Create</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="ml-1 p-2 text-text rounded-md hover:bg-bg transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 py-3 border-t border-border animate-fade-in">
          <div className="flex flex-col space-y-3">
            <button
              onClick={onViewMyKeys}
              className="flex items-center gap-2 text-text py-2 px-1"
              aria-label="View my keys"
            >
              <Wallet className="w-4 h-4" />
              <span>My Keys</span>
            </button>
            
            <button
              onClick={onViewProfile}
              className="flex items-center gap-2 text-text py-2 px-1"
              aria-label="View profile"
            >
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
            
            <button
              onClick={onOpenDocs}
              className="flex items-center gap-2 text-text py-2 px-1"
              aria-label="Open documentation"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Documentation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
