'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })

    // Animated background gradient shift
    tl.to(bgRef.current, {
      opacity: 1,
      duration: 1.2,
      ease: 'power2.out'
    }, 0)

    // Staggered text animations with split effect
    tl.to(titleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out'
    }, 0.2)

    tl.to(subtitleRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out'
    }, 0.4)

    tl.to(buttonsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out'
    }, 0.6)

    // Parallax orbit animation
    gsap.to(orbitRef.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'none'
    })

    // Button hover effects with morphing
    const buttons = buttonsRef.current?.querySelectorAll('button')
    buttons?.forEach((button) => {
      button.addEventListener('mouseenter', () => {
        gsap.to(button, {
          scale: 1.08,
          duration: 0.3,
          ease: 'back.out',
          overwrite: 'auto'
        })
      })

      button.addEventListener('mouseleave', () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.3,
          ease: 'back.out',
          overwrite: 'auto'
        })
      })
    })

    // Smooth scroll to next section on scroll indicator click
    const scrollIndicator = scrollIndicatorRef.current
    const handleScrollClick = () => {
      const nextSection = document.getElementById('vsl-section')
      if (nextSection) {
        // Calculate target position
        const targetY = nextSection.offsetTop
        const startY = window.scrollY
        const distance = targetY - startY
        const duration = 1200 // 1.2 seconds in milliseconds
        let startTime: number | null = null

        // Easing function for smooth animation (ease-in-out)
        const easeInOutCubic = (t: number): number => {
          return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
        }

        const animateScroll = (currentTime: number) => {
          if (startTime === null) startTime = currentTime
          const timeElapsed = currentTime - startTime
          const progress = Math.min(timeElapsed / duration, 1)
          
          const easedProgress = easeInOutCubic(progress)
          const currentY = startY + distance * easedProgress
          
          window.scrollTo(0, currentY)
          
          if (progress < 1) {
            requestAnimationFrame(animateScroll)
          }
        }

        requestAnimationFrame(animateScroll)
      }
    }

    scrollIndicator?.addEventListener('click', handleScrollClick)

    return () => {
      scrollIndicator?.removeEventListener('click', handleScrollClick)
    }
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-16 md:pt-20"
    >
      {/* Animated background */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-0"
        style={{
          background: 'linear-gradient(135deg, #050505 0%, #1a0a3e 20%, #0a1a3e 40%, #0a2a4e 60%, #050505 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 12s ease infinite'
        }}
      />

      {/* Animated orbiting elements */}
      <div
        ref={orbitRef}
        className="absolute inset-0 opacity-30"
      >
        <div className="absolute top-10 right-20 w-64 h-64 rounded-full blur-3xl bg-gradient-to-r from-primary/30 to-transparent" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full blur-3xl bg-gradient-to-r from-accent/20 to-secondary/20" />
      </div>

      {/* Content container */}
      <div className="relative z-10 text-center px-4 md:px-6 max-w-4xl mx-auto">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold mb-4 opacity-0 translate-y-8 leading-tight"
        >
          <span className="gradient-text block">Transform Your Vision</span>
          <span className="text-foreground">Into Reality</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-base md:text-lg text-muted-foreground mb-8 opacity-0 translate-y-8 leading-relaxed max-w-2xl mx-auto"
        >
          Experience cutting-edge design, advanced animations, and premium digital craftsmanship that elevates your brand
        </p>

        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 translate-y-8"
        >
          <button className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-foreground font-bold hover-lift hover-glow transition-all duration-300 shadow-lg text-sm md:text-base">
            Watch Our Story
          </button>
          <button className="px-6 py-3 rounded-full border-2 border-accent text-accent font-bold hover-lift hover:bg-accent/10 transition-all duration-300 text-sm md:text-base">
            Explore Portfolio
          </button>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer group"
      >
        <div className="animate-bounce">
          <div className="w-8 h-12 border-2 border-primary rounded-full flex items-start justify-center p-2 group-hover:border-accent transition-colors duration-300">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse group-hover:bg-accent transition-colors duration-300" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  )
}
