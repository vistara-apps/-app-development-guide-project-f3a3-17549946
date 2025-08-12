
'use client'

import { Key, Plus, Wallet, User, ExternalLink, Bookmark } from 'lucide-react'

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
  return (
    <header className="flex justify-between items-center py-6 border-b border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <Key className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">KeyChat</h1>
          <p className="text-sm text-muted">Tokenized Communities</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {!isFrameAdded && (
          <button
            onClick={onAddFrame}
            className="flex items-center gap-2 bg-accent text-text px-3 py-2 rounded-md text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            <Bookmark className="w-4 h-4" />
            Save
          </button>
        )}
        
        <button
          onClick={onViewMyKeys}
          className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
        >
          <Wallet className="w-4 h-4" />
          Keys
        </button>
        
        <button
          onClick={onViewProfile}
          className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
        >
          <User className="w-4 h-4" />
          Profile
        </button>
        
        <button
          onClick={onOpenDocs}
          className="flex items-center gap-2 text-muted hover:text-text text-sm font-semibold transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Docs
        </button>
        
        <button
          onClick={onCreateCommunity}
          className="flex items-center gap-2 btn-primary text-sm"
        >
          <Plus className="w-4 h-4" />
          Create
        </button>
      </div>
    </header>
  )
}
