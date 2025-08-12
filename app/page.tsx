
'use client'

import { useMiniKit, useAddFrame, useOpenUrl, useViewProfile, usePrimaryButton } from '@coinbase/onchainkit/minikit'
import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { CommunityGrid } from './components/CommunityGrid'
import { CreateCommunityModal } from './components/CreateCommunityModal'
import { MyKeysModal } from './components/MyKeysModal'
import { CommunityDetailModal } from './components/CommunityDetailModal'

export default function HomePage() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showMyKeysModal, setShowMyKeysModal] = useState(false)
  const [selectedCommunity, setSelectedCommunity] = useState<any>(null)
  const [userKeys, setUserKeys] = useState<any[]>([])
  
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const viewProfile = useViewProfile()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = async () => {
    const result = await addFrame()
    if (result) {
      console.log('Frame added:', result.url, result.token)
    }
  }

  usePrimaryButton(
    { text: selectedCommunity ? 'Buy Access Key' : 'Explore Communities' },
    () => {
      if (selectedCommunity) {
        // Handle key purchase
        console.log('Purchasing key for:', selectedCommunity.name)
      } else {
        // Scroll to communities or show featured
        document.getElementById('communities')?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  )

  return (
    <div className="min-h-screen bg-bg">
      <div className="container-app">
        <Header 
          onCreateCommunity={() => setShowCreateModal(true)}
          onViewMyKeys={() => setShowMyKeysModal(true)}
          onAddFrame={handleAddFrame}
          onViewProfile={viewProfile}
          onOpenDocs={() => openUrl('https://docs.keychat.app')}
          isFrameAdded={context?.client.added}
        />

        <main className="py-8">
          {/* Hero Section */}
          <section className="text-center mb-12 animate-fade-in">
            <h1 className="text-display text-text mb-4">
              Unlock Exclusive Creator Communities
            </h1>
            <p className="text-body text-muted max-w-2xl mx-auto mb-8">
              Join tokenized communities with access keys. Support creators, earn revenue, and trade your membership.
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Community
              </button>
              <button 
                onClick={() => setShowMyKeysModal(true)}
                className="btn-secondary"
              >
                My Keys
              </button>
            </div>
          </section>

          {/* Communities Grid */}
          <section id="communities" className="animate-slide-up">
            <CommunityGrid 
              onSelectCommunity={setSelectedCommunity}
            />
          </section>
        </main>

        {/* Modals */}
        {showCreateModal && (
          <CreateCommunityModal onClose={() => setShowCreateModal(false)} />
        )}
        
        {showMyKeysModal && (
          <MyKeysModal 
            keys={userKeys}
            onClose={() => setShowMyKeysModal(false)} 
          />
        )}
        
        {selectedCommunity && (
          <CommunityDetailModal 
            community={selectedCommunity}
            onClose={() => setSelectedCommunity(null)}
          />
        )}
      </div>
    </div>
  )
}
