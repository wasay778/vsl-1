'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CtaSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const button1Ref = useRef<HTMLButtonElement>(null)
  const button2Ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
        end: 'top 20%',
        scrub: 0.8,
      },
    })

    tl.from(headingRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
    }, 0)
      .from(subtitleRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
      }, 0.1)
      .from(buttonsRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
      }, 0.2)

    // Advanced button hover effects with morph
    ;[button1Ref.current, button2Ref.current].forEach((button) => {
      if (!button) return

      button.addEventListener('mouseenter', () => {
        gsap.to(button, {
          scale: 1.1,
          duration: 0.4,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto'
        })
        
        gsap.to(button, {
          boxShadow: '0 20px 50px rgba(100, 200, 255, 0.4), 0 0 30px rgba(220, 100, 180, 0.2)',
          duration: 0.4,
        })
      })

      button.addEventListener('mouseleave', () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.4,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto'
        })
        
        gsap.to(button, {
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
          duration: 0.4,
        })
      })
    })
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-32 px-4 md:px-8 overflow-hidden"
    >
      {/* Animated gradient background with depth */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-card/30 to-background" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl bg-gradient-to-l from-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl bg-gradient-to-r from-accent/15 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2
          ref={headingRef}
          className="text-3xl md:text-5xl font-bold mb-4 leading-tight"
        >
          <span className="gradient-text block mb-1">Ready to Create</span>
          <span className="text-foreground">Something Extraordinary?</span>
        </h2>

        <p 
          ref={subtitleRef}
          className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto"
        >
          Let's collaborate on your next project and bring your vision to life with cutting-edge design and advanced digital craftsmanship.
        </p>

        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
        >
          <button
            ref={button1Ref}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-foreground font-bold hover-lift transition-all duration-300 shadow-lg text-sm md:text-base relative overflow-hidden group whitespace-nowrap"
          >
            <span className="relative z-10">Start Your Project</span>
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
          
          <button
            ref={button2Ref}
            className="px-6 py-3 rounded-full font-bold hover-lift transition-all duration-300 text-sm md:text-base relative whitespace-nowrap"
            style={{
              border: '2px solid transparent',
              background: 'linear-gradient(white, white), linear-gradient(135deg, #00c8ff, #dc64b4, #8b64ff)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              color: 'white',
              backdropFilter: 'blur(10px)',
            }}
          >
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  )
}
