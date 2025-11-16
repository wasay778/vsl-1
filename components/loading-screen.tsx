'use client'

import { useEffect, useState } from 'react'
import gsap from 'gsap'

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      gsap.to('.loading-screen', {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => setIsLoading(false),
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="loading-screen fixed inset-0 bg-background flex items-center justify-center z-50 pointer-events-none">
      <div className="flex flex-col items-center gap-8">
        {/* Animated logo */}
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-primary animate-spin" />
          <div 
            className="absolute inset-3 rounded-full border-2 border-transparent border-b-accent border-l-accent"
            style={{ animation: 'spin 3s linear reverse infinite' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-accent opacity-50 blur-md" />
          </div>
        </div>

        {/* Loading text */}
        <div className="text-center">
          <p className="text-foreground font-semibold mb-2">Loading Experience</p>
          <div className="flex gap-1 justify-center">
            <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0s' }} />
            <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
